import type { PDFDict, PDFDocument, PDFObject } from "pdf-lib";

export interface Finding { label: string; value: string }

/** Remove EXIF, XMP, IPTC and comments from a JPEG. Color profiles and Adobe color markers are kept. */
export function stripJpegMetadata(jpeg: Uint8Array): Uint8Array {
  if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8) return jpeg;
  const keep: [number, number][] = [[0, 2]];
  let at = 2, removed = false;
  while (at + 4 <= jpeg.length && jpeg[at] === 0xff && jpeg[at + 1] !== 0xda) {
    const marker = jpeg[at + 1], end = at + 2 + (jpeg[at + 2] << 8 | jpeg[at + 3]);
    if (end > jpeg.length || end < at + 4) return jpeg;
    if (marker === 0xe1 || marker === 0xed || marker === 0xfe) removed = true;
    else keep.push([at, end]);
    at = end;
  }
  if (!removed) return jpeg;
  keep.push([at, jpeg.length]);
  const out = new Uint8Array(keep.reduce((sum, [a, b]) => sum + b - a, 0));
  let offset = 0;
  for (const [a, b] of keep) { out.set(jpeg.subarray(a, b), offset); offset += b - a; }
  return out;
}

/** Visit every dictionary in the file, including ones nested inside other objects. */
async function eachDict(doc: PDFDocument, visit: (dict: PDFDict) => void) {
  const { PDFArray, PDFDict, PDFStream } = await import("pdf-lib");
  const walk = (object: PDFObject) => {
    if (object instanceof PDFStream) walk(object.dict);
    else if (object instanceof PDFDict) { visit(object); object.values().forEach(walk); }
    else if (object instanceof PDFArray) object.asArray().forEach(walk);
  };
  for (const [, object] of doc.context.enumerateIndirectObjects()) walk(object);
}

async function jpegStreams(doc: PDFDocument) {
  const { PDFArray, PDFName, PDFRawStream } = await import("pdf-lib");
  return doc.context.enumerateIndirectObjects().flatMap(([ref, object]) => {
    if (!(object instanceof PDFRawStream)) return [];
    const filter = object.dict.lookup(PDFName.of("Filter"));
    const only = filter instanceof PDFArray && filter.size() === 1 ? filter.lookup(0) : filter;
    return only === PDFName.of("DCTDecode") ? [{ ref, stream: object, clean: stripJpegMetadata(object.contents) }] : [];
  });
}

/** List what the file reveals beyond its visible pages. */
export async function findMetadata(doc: PDFDocument): Promise<Finding[]> {
  const { PDFDict, PDFHexString, PDFName, PDFString } = await import("pdf-lib");
  const found: Finding[] = [];
  const info = doc.context.trailerInfo.Info ? doc.context.lookup(doc.context.trailerInfo.Info) : undefined;
  if (info instanceof PDFDict) for (const key of info.keys()) {
    const raw = info.lookup(key);
    const value = raw instanceof PDFString || raw instanceof PDFHexString ? raw.decodeText().trim() : "";
    if (value) found.push({ label: key.decodeText().replace(/([a-z])([A-Z])/g, "$1 $2"), value });
  }
  let xmp = 0, scripts = 0, authors = 0, files = 0;
  await eachDict(doc, (dict) => {
    if (dict.has(PDFName.of("Metadata")) || dict.has(PDFName.of("PieceInfo"))) xmp++;
    if (dict.get(PDFName.of("S")) === PDFName.of("JavaScript")) scripts++;
    if (dict.get(PDFName.of("Type")) === PDFName.of("Filespec") && dict.has(PDFName.of("EF"))) files++;
    if (dict.has(PDFName.of("T")) && dict.has(PDFName.of("Subtype")) && dict.has(PDFName.of("Rect")) && dict.get(PDFName.of("Subtype")) !== PDFName.of("Widget")) authors++;
  });
  const photos = (await jpegStreams(doc)).filter(({ stream, clean }) => clean !== stream.contents).length;
  if (xmp) found.push({ label: "Hidden XMP or app data", value: `${xmp} block${xmp > 1 ? "s" : ""}` });
  if (photos) found.push({ label: "Photo metadata (EXIF, may include GPS)", value: `${photos} image${photos > 1 ? "s" : ""}` });
  if (files) found.push({ label: "Attached files", value: String(files) });
  if (scripts) found.push({ label: "Scripts", value: String(scripts) });
  if (authors) found.push({ label: "Comments with an author name", value: String(authors) });
  return found;
}

/** Remove metadata, attachments and scripts. The caller must rewrite the file with qpdf so unreferenced objects are dropped too. */
export async function stripMetadata(doc: PDFDocument): Promise<void> {
  const { PDFDict, PDFName, PDFRawStream } = await import("pdf-lib");
  const name = (value: string) => PDFName.of(value);
  for (const { ref, stream, clean } of await jpegStreams(doc)) if (clean !== stream.contents) doc.context.assign(ref, PDFRawStream.of(stream.dict, clean));
  await eachDict(doc, (dict) => {
    for (const key of ["Metadata", "PieceInfo", "LastModified", "AF"]) dict.delete(name(key));
    // Comment author, dates and ID. In a form field "T" is the field name, so those are left alone.
    if (dict.has(name("Rect")) && dict.has(name("Subtype")) && dict.get(name("Subtype")) !== name("Widget")) for (const key of ["T", "M", "CreationDate", "NM"]) dict.delete(name(key));
    const names = dict.lookup(name("Names"));
    if (names instanceof PDFDict) for (const key of ["EmbeddedFiles", "JavaScript"]) names.delete(name(key));
    for (const key of ["A", "OpenAction"]) {
      const action = dict.lookup(name(key));
      if (action instanceof PDFDict && action.get(name("S")) === name("JavaScript")) dict.delete(name(key));
    }
    dict.delete(name("AA"));
  });
  doc.context.trailerInfo.Info = undefined;
  doc.context.trailerInfo.ID = undefined;
}

/** Interactive objects that someone could still edit or read separately from the page. Links are not counted. */
export async function countEditable(doc: PDFDocument): Promise<{ fields: number; comments: number }> {
  const { PDFDict, PDFName } = await import("pdf-lib");
  let fields = 0, comments = 0;
  for (const page of doc.getPages()) for (const entry of page.node.Annots()?.asArray() ?? []) {
    const annotation = doc.context.lookup(entry);
    if (!(annotation instanceof PDFDict)) continue;
    const type = annotation.get(PDFName.of("Subtype"));
    if (type === PDFName.of("Widget")) fields++;
    else if (type !== PDFName.of("Link") && type !== PDFName.of("Popup")) comments++;
  }
  return { fields, comments };
}

/** Government forms often carry a "usage rights" signature (UR3), which is not a person's signature. */
export function isDigitallySigned(bytes: Uint8Array): boolean {
  const text = new TextDecoder("latin1").decode(bytes);
  return text.includes("/ByteRange") && !text.includes("/UR3");
}

/** Lock forms and comments into the page and/or remove hidden data, then prove it by reading the result back. */
export async function cleanPdf(bytes: Uint8Array, toolkit: { flatten(pdf: Uint8Array): Promise<Uint8Array>; compress(pdf: Uint8Array): Promise<Uint8Array> }, options: { flatten: boolean; strip: boolean }): Promise<Uint8Array> {
  const { PDFDict, PDFDocument, PDFName } = await import("pdf-lib");
  const load = (data: Uint8Array) => PDFDocument.load(data, { updateMetadata: false });
  const doc = await load(options.flatten ? await toolkit.flatten(bytes) : bytes);
  if (options.flatten) {
    // qpdf draws every visible field and comment onto the page; what remains has no appearance, such as closed notes.
    for (const page of doc.getPages()) {
      const links = (page.node.Annots()?.asArray() ?? []).filter((entry) => { const a = doc.context.lookup(entry); return a instanceof PDFDict && a.get(PDFName.of("Subtype")) === PDFName.of("Link"); });
      if (links.length) page.node.set(PDFName.of("Annots"), doc.context.obj(links)); else page.node.delete(PDFName.of("Annots"));
    }
    doc.catalog.delete(PDFName.of("AcroForm"));
  }
  if (options.strip) await stripMetadata(doc);
  // The qpdf rewrite drops everything that is no longer referenced, including the removed metadata itself.
  const output = await toolkit.compress(await doc.save());
  const check = await load(output);
  const left = await countEditable(check);
  if (check.getPageCount() !== doc.getPageCount() || (options.flatten && left.fields + left.comments) || (options.strip && (await findMetadata(check)).length)) throw new Error("The cleaned file did not pass its check, so it was discarded. Your original is unchanged.");
  return output;
}
