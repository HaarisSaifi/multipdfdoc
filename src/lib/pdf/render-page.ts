import { getPdfJs, getSafePdfDocumentParams } from "./pdfjs-loader";

/** Open a PDF for preview. pdf.js takes ownership of the bytes it receives, so it gets its own copy. */
export async function openPdf(bytes: Uint8Array): Promise<any> {
  const pdfjs = await getPdfJs();
  try {
    return await pdfjs.getDocument(getSafePdfDocumentParams(bytes.slice())).promise;
  } catch (error: any) {
    throw new Error(error?.name === "PasswordException"
      ? "This PDF is password-protected. Unlock it with the Unlock PDF tool first."
      : "Unable to read this PDF. Check that the file opens in a PDF reader and is not damaged.");
  }
}

/** Render one page as displayed. Returns the canvas and the page size in points. */
export async function renderPdfPage(pdf: any, pageNumber: number, pickScale: (width: number, height: number) => number) {
  const page = await pdf.getPage(pageNumber);
  const { width, height } = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: pickScale(width, height) });
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("Your browser could not create a canvas for this page.");
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  page.cleanup();
  return { canvas, width, height };
}

export const canvasBytes = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Uint8Array>((resolve, reject) => canvas.toBlob(async (blob) => {
    if (blob) resolve(new Uint8Array(await blob.arrayBuffer()));
    else reject(new Error("Your browser could not encode this page. Try a smaller document."));
  }, type, quality));

export const MAX_IMAGE_PAGES = 50;

/** Render every page in turn, freeing each canvas before the next so long files do not exhaust memory. */
export async function forEachPage(pdf: any, dpi: number, visit: (canvas: HTMLCanvasElement, width: number, height: number, page: number) => Promise<void> | void) {
  if (pdf.numPages > MAX_IMAGE_PAGES) throw new Error(`This PDF has ${pdf.numPages} pages; the limit is ${MAX_IMAGE_PAGES} at a time. Split it into smaller parts first.`);
  for (let number = 1; number <= pdf.numPages; number++) {
    const { canvas, width, height } = await renderPdfPage(pdf, number, (w, h) => Math.min(dpi / 72, Math.sqrt(16e6 / (w * h))));
    await visit(canvas, width, height, number);
    canvas.width = canvas.height = 0;
  }
}
