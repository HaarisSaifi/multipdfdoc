/** Position and size as fractions (0–1) of the page as displayed, measured from its top-left corner. */
export interface PageBox { id: number; page: number; x: number; y: number; w: number; h: number }

/** Draw transparent PNGs onto existing pages, respecting page rotation and crop box. */
export async function stampImages(source: Uint8Array, stamps: (PageBox & { png: Uint8Array })[]): Promise<Uint8Array> {
  const { PDFDocument, degrees } = await import("pdf-lib");
  const doc = await PDFDocument.load(source);
  const embedded = new Map<Uint8Array, Awaited<ReturnType<typeof doc.embedPng>>>();
  for (const { page: pageNumber, x: left, y: top, w, h, png } of stamps) {
    const page = doc.getPage(pageNumber - 1);
    const crop = page.getCropBox();
    const angle = ((page.getRotation().angle % 360) + 360) % 360;
    const sideways = angle === 90 || angle === 270;
    const width = w * (sideways ? crop.height : crop.width), height = h * (sideways ? crop.width : crop.height);
    // The stamp's visual bottom-left corner, mapped into the page's unrotated coordinates.
    const u = left, v = top + h;
    const [fx, fy] = angle === 90 ? [v, u] : angle === 180 ? [1 - u, v] : angle === 270 ? [1 - v, 1 - u] : [u, 1 - v];
    let image = embedded.get(png);
    if (!image) { image = await doc.embedPng(png); embedded.set(png, image); }
    page.drawImage(image, { x: crop.x + fx * crop.width, y: crop.y + fy * crop.height, width, height, rotate: degrees(angle) });
  }
  return doc.save();
}
