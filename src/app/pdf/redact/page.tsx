"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Download, EyeOff, FileText, Plus, RefreshCw, ShieldCheck } from "lucide-react";
import { AdPlaceholder } from "@/components/ads/AdPlaceholder";
import { NextSteps } from "@/components/seo/NextSteps";
import { PageStage } from "@/components/pdf/PageStage";
import { PdfDropzone } from "@/components/pdf/PdfDropzone";
import { useDownloadUrl } from "@/lib/use-download-url";
import type { PageBox } from "@/lib/pdf/stamp-images";
import { buildRedactedPdf, interactivePages, type PageImage } from "@/lib/pdf/redact";
import { canvasBytes, openPdf, renderPdfPage } from "@/lib/pdf/render-page";

const MAX_FLAT = 50;

/** Reopen the finished file and confirm that flattened pages hold no text or interactive objects. */
async function verify(output: Uint8Array, flattened: Iterable<number>, pages: number) {
  const pdf = await openPdf(output);
  try {
    if (pdf.numPages !== pages) throw new Error("The redacted file has the wrong number of pages, so it was discarded.");
    for (const number of flattened) {
      const page = await pdf.getPage(number);
      if ((await page.getTextContent()).items.length || (await page.getAnnotations()).length) throw new Error(`Page ${number} still contained text after redaction, so the file was discarded.`);
    }
  } finally { await pdf.destroy(); }
}

export default function RedactPdfPage() {
  const [file, setFile] = useState<{ name: string; bytes: Uint8Array; pdf: any; pages: number; interactive: number[] } | null>(null);
  const [page, setPage] = useState(1);
  const [boxes, setBoxes] = useState<PageBox[]>([]);
  const [flattenAll, setFlattenAll] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState("");
  const [downloadUrl, setDownloadUrl] = useDownloadUrl();
  const nextId = useRef(1);
  const busy = progress !== null;

  useEffect(() => { setDownloadUrl(null); }, [boxes, flattenAll, setDownloadUrl]);
  useEffect(() => () => { file?.pdf.destroy(); }, [file]);

  const openFile = async (f: File) => {
    setErrorMsg(null); setProgress("Opening…");
    let pdf: any = null;
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      pdf = await openPdf(bytes);
      const { PDFDocument } = await import("pdf-lib");
      const source = await PDFDocument.load(bytes).catch(() => { throw new Error("This PDF restricts editing or uses an unsupported structure. Unlock it or export a fresh copy first."); });
      setFile({ name: f.name, bytes, pdf, pages: pdf.numPages, interactive: interactivePages(source) });
      setPage(1); setBoxes([]);
    } catch (error: any) { pdf?.destroy(); setErrorMsg(error.message); } finally { setProgress(null); }
  };
  const addBox = (box: Omit<PageBox, "id">) => setBoxes([...boxes, { ...box, id: nextId.current++ }]);

  const marked = [...new Set(boxes.map((b) => b.page))].sort((a, b) => a - b);
  const flat = file ? (flattenAll ? Array.from({ length: file.pages }, (_, i) => i + 1) : [...new Set([...marked, ...file.interactive])].sort((a, b) => a - b)) : [];

  const redact = async () => {
    if (!file || !boxes.length) return;
    setErrorMsg(null); setProgress("Starting…");
    try {
      if (flat.length > MAX_FLAT) throw new Error(`This would turn ${flat.length} pages into images; the limit is ${MAX_FLAT} at a time. Split the PDF into smaller parts first.`);
      const images = new Map<number, PageImage>();
      for (const number of flat) {
        setProgress(`Flattening page ${number}…`);
        // 200 DPI, reduced only for unusually large sheets.
        const { canvas, width, height } = await renderPdfPage(file.pdf, number, (w, h) => Math.min(200 / 72, Math.sqrt(16e6 / (w * h))));
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = "#000000";
        for (const b of boxes) if (b.page === number) {
          const left = Math.floor(b.x * canvas.width), top = Math.floor(b.y * canvas.height);
          ctx.fillRect(left, top, Math.ceil((b.x + b.w) * canvas.width) - left, Math.ceil((b.y + b.h) * canvas.height) - top);
        }
        images.set(number, { jpeg: await canvasBytes(canvas, "image/jpeg", 0.9), width, height });
        canvas.width = canvas.height = 0;
      }
      setProgress("Checking the result…");
      const { PDFDocument } = await import("pdf-lib");
      const output = await buildRedactedPdf(await PDFDocument.load(file.bytes), images);
      await verify(output, flat, file.pages);
      setResult(`${boxes.length} area${boxes.length > 1 ? "s" : ""} removed. Checked: no selectable text remains on ${flat.length === 1 ? `page ${flat[0]}` : `the ${flat.length} flattened pages`}.`);
      setDownloadUrl(URL.createObjectURL(new Blob([output as BlobPart], { type: "application/pdf" })));
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error?.message || "Redaction failed. Your original file is unchanged.");
    } finally { setProgress(null); }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"><fieldset disabled={busy} className="contents" aria-busy={busy}>
      <div className="text-center space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Text is removed, not covered
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight">Redact PDF <span className="text-violet-600">Permanently</span></h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">Black out SSNs, Aadhaar numbers, bank details and names. Marked pages are rebuilt as flat images, so the text under each box is gone from the file. Nothing is uploaded.</p>
      </div>

      <AdPlaceholder slot="top-leaderboard" format="horizontal" />

      <div className="mt-8 bubble-card p-5 sm:p-8">
        {!file ? <PdfDropzone title="Select or drop a PDF to redact" hint="The file opens in this browser tab only. Your original is never changed or sent to a server." onFile={openFile} /> : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 lg:order-2">
              <PageStage pdf={file.pdf} pageCount={file.pages} page={page} onPage={setPage} boxes={boxes} onBoxes={setBoxes} onDraw={addBox} label={(b) => `Redaction box ${boxes.indexOf(b) + 1} on page ${b.page}`} boxClass="bg-slate-900/80 border border-slate-900" onError={setErrorMsg} />
            </div>
            <div className="lg:col-span-5 lg:order-1 space-y-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0"><FileText className="w-5 h-5 text-violet-600 shrink-0" /><p className="text-xs font-bold text-slate-900 truncate">{file.name}</p></div>
                <button type="button" onClick={() => setFile(null)} className="text-xs text-slate-600 hover:text-rose-600 font-semibold whitespace-nowrap">Change file</button>
              </div>
              <div className="space-y-3">
                <h2 className="font-display font-bold text-base text-slate-900">1. Mark what to remove</h2>
                <p className="text-xs text-slate-600 leading-relaxed">Drag across the page to draw a box over each private detail. Boxes look slightly see-through here so you can check their position; they are solid black in the download.</p>
                <button type="button" onClick={() => addBox({ page, x: 0.3, y: 0.3, w: 0.3, h: 0.04 })} className="px-4 py-2 rounded-full text-xs btn-bubble btn-bubble-secondary gap-1.5 whitespace-nowrap"><Plus className="w-4 h-4" />Add a box without drawing</button>
                <p className="text-xs font-semibold text-slate-700">{boxes.length ? `${boxes.length} box${boxes.length > 1 ? "es" : ""} on page${marked.length > 1 ? "s" : ""} ${marked.join(", ")}` : "No boxes yet"}</p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display font-bold text-base text-slate-900">2. Choose what becomes an image</h2>
                <label className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"><input type="checkbox" checked={flattenAll} onChange={(e) => setFlattenAll(e.target.checked)} className="mt-0.5 accent-violet-600" /><span><strong>Flatten every page.</strong> Safest choice: it also removes hidden text and layers on pages you did not mark. The file can get larger and no text stays selectable.</span></label>
                {!flattenAll && file.interactive.length > 0 && <p className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">{file.interactive.length > 1 ? `Pages ${file.interactive.slice(0, 12).join(", ")}${file.interactive.length > 12 ? "…" : ""} contain` : `Page ${file.interactive[0]} contains`} links, form fields or comments and will also be flattened, because those objects can carry hidden data.</p>}
              </div>
              <button type="button" onClick={redact} disabled={!boxes.length} className="w-full py-3.5 rounded-full text-sm btn-bubble btn-bubble-violet gap-2 disabled:opacity-50">{busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <EyeOff className="w-4 h-4" />}{progress ?? "Redact permanently"}</button>
              {downloadUrl && (
                <div role="status" className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 space-y-3">
                  <p className="text-sm font-bold text-slate-900">Your redacted PDF is ready</p>
                  <p className="text-xs text-slate-700 leading-relaxed">{result} Look through every page before you share it: the tool removes what you marked, and cannot know what you missed.</p>
                  <a href={downloadUrl} download={`redacted_${file.name}`} className="w-full py-3 text-sm btn-bubble btn-bubble-emerald gap-2"><Download className="w-4 h-4" />Download redacted PDF</a>
              <NextSteps from="/pdf/redact" />
                </div>
              )}
            </div>
          </div>
        )}
        {errorMsg && <div role="alert" className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-3"><AlertCircle className="w-5 h-5 shrink-0" /><span>{errorMsg}</span></div>}
      </div>

      <AdPlaceholder slot="mid-rectangle" format="rectangle" />
    </fieldset></div>
  );
}
