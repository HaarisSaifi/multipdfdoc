import type { PDFDocument, PDFPage } from "pdf-lib";

export interface PageImage { jpeg: Uint8Array; width: number; height: number }

// Everything else on a page dictionary (links, comments, article threads, private app data) can point at
// other pages, and copying it would carry a redacted page's original text into the output.
const VISIBLE_KEYS = new Set(["Type", "Contents", "Resources", "MediaBox", "CropBox", "BleedBox", "TrimBox", "ArtBox", "Rotate", "Group", "UserUnit"]);
const keyName = (key: { asString(): string }) => key.asString().slice(1);

/** Pages with links, form fields or comments: these must become images, because their extras cannot be copied safely. */
export function interactivePages(doc: PDFDocument): number[] {
  return doc.getPages().flatMap((page: PDFPage, index) => (page.node.Annots()?.size() ? [index + 1] : []));
}

/** Build a new file: pages in `images` contain only their picture, other pages keep only their visible content. */
export async function buildRedactedPdf(source: PDFDocument, images: Map<number, PageImage>): Promise<Uint8Array> {
  const { PDFDocument } = await import("pdf-lib");
  const unsafe = interactivePages(source).filter((page) => !images.has(page));
  if (unsafe.length) throw new Error(`Page ${unsafe[0]} has links or form fields and must be flattened.`);
  const output = await PDFDocument.create();
  for (let number = 1; number <= source.getPageCount(); number++) {
    const image = images.get(number);
    if (image) {
      output.addPage([image.width, image.height]).drawImage(await output.embedJpg(image.jpeg), { x: 0, y: 0, width: image.width, height: image.height });
      continue;
    }
    const node = source.getPage(number - 1).node;
    // Inherited values live on the parent, so write them onto the page before copying it.
    node.normalize();
    for (const key of node.keys()) if (keyName(key) !== "Parent" && !VISIBLE_KEYS.has(keyName(key))) node.delete(key);
    const [copy] = await output.copyPages(source, [number - 1]);
    output.addPage(copy);
  }
  return output.save();
}
