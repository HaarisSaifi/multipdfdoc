/** Replace color with its brightness, in place. */
export function toGray(pixels: Uint8ClampedArray): void {
  for (let i = 0; i < pixels.length; i += 4) pixels[i] = pixels[i + 1] = pixels[i + 2] = Math.round(0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]);
}

/** Pack pixels into one bit each (1 = white), padded to whole bytes per row as PDF requires. */
export function toBits(pixels: Uint8ClampedArray, width: number, height: number, threshold: number): Uint8Array {
  const stride = Math.ceil(width / 8), bits = new Uint8Array(stride * height);
  for (let y = 0, i = 0; y < height; y++) for (let x = 0; x < width; x++, i += 4) {
    if (0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2] >= threshold) bits[y * stride + (x >> 3)] |= 0x80 >> (x & 7);
  }
  return bits;
}

export type ScanPage = { width: number; height: number } & ({ jpeg: Uint8Array } | { bits: Uint8Array; columns: number; rows: number });

/** Build a PDF whose pages are only pictures: JPEG, or true one-bit black and white. */
export async function buildScanPdf(pages: ScanPage[]): Promise<Uint8Array> {
  const { PDFDocument, concatTransformationMatrix, drawObject, popGraphicsState, pushGraphicsState } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  for (const entry of pages) {
    const page = doc.addPage([entry.width, entry.height]);
    if ("jpeg" in entry) { page.drawImage(await doc.embedJpg(entry.jpeg), { x: 0, y: 0, width: entry.width, height: entry.height }); continue; }
    const image = doc.context.register(doc.context.flateStream(entry.bits, { Type: "XObject", Subtype: "Image", Width: entry.columns, Height: entry.rows, ColorSpace: "DeviceGray", BitsPerComponent: 1 }));
    page.pushOperators(pushGraphicsState(), concatTransformationMatrix(entry.width, 0, 0, entry.height, 0, 0), drawObject(page.node.newXObject("Scan", image)), popGraphicsState());
  }
  return doc.save();
}
