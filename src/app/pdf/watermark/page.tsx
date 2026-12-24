"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, CalendarDays, Download, FileText, RefreshCw, ShieldCheck, Stamp } from "lucide-react";
import { AdPlaceholder } from "@/components/ads/AdPlaceholder";
import { PdfDropzone } from "@/components/pdf/PdfDropzone";
import { NextSteps } from "@/components/seo/NextSteps";
import { canvasBytes, forEachPage, openPdf, renderPdfPage } from "@/lib/pdf/render-page";
import { buildScanPdf, type ScanPage } from "@/lib/pdf/scan-pdf";
import { stampImages } from "@/lib/pdf/stamp-images";
import { useDownloadUrl } from "@/lib/use-download-url";
import { drawWatermark, type WatermarkStyle } from "@/lib/watermark";

const PRESETS = ["FOR KYC ONLY", "CONFIDENTIAL", "DRAFT", "COPY"];
const COLORS = [{ name: "Red", value: "#B91C1C" }, { name: "Grey", value: "#475569" }, { name: "Blue", value: "#1D4ED8" }];

function newCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width); canvas.height = Math.round(height);
  return canvas;
}

/** ID cards are often phone photos, so accept an image and turn it into a one-page PDF first. */
async function imageToPdf(file: File) {
  const bitmap = await createImageBitmap(file).catch(() => { throw new Error("Choose a PDF, JPG, PNG or WebP file."); });
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height)), canvas = newCanvas(bitmap.width * scale, bitmap.height * scale), ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const fit = 842 / Math.max(canvas.width, canvas.height);
  return buildScanPdf([{ width: canvas.width * fit, height: canvas.height * fit, jpeg: await canvasBytes(canvas, "image/jpeg", 0.92) }]);
}

export default function WatermarkPdfPage() {
  const [file, setFile] = useState<{ name: string; bytes: Uint8Array; pdf: any; first: HTMLCanvasElement } | null>(null);
  const [style, setStyle] = useState<WatermarkStyle>({ text: "CONFIDENTIAL", color: COLORS[0].value, opacity: 0.25, size: 7, repeat: true });
  const [burn, setBurn] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useDownloadUrl();
  const preview = useRef<HTMLCanvasElement>(null);
  const busy = progress !== null;

  useEffect(() => { setDownloadUrl(null); }, [file, style, burn, setDownloadUrl]);
  useEffect(() => () => { file?.pdf.destroy(); }, [file]);
  useEffect(() => {
    if (!file || !preview.current) return;
    const canvas = preview.current, ctx = canvas.getContext("2d")!;
    canvas.width = file.first.width; canvas.height = file.first.height;
    ctx.drawImage(file.first, 0, 0);
    drawWatermark(ctx, canvas.width, canvas.height, style);
  }, [file, style]);

  const openFile = async (f: File) => {
    setErrorMsg(null); setProgress("Opening…");
    try {
      const isPdf = f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");
      const bytes = isPdf ? new Uint8Array(await f.arrayBuffer()) : await imageToPdf(f);
      const pdf = await openPdf(bytes);
      const { canvas } = await renderPdfPage(pdf, 1, (w, h) => Math.min(1000 / w, Math.sqrt(4e6 / (w * h))));
      if (!isPdf) setBurn(true);
      setFile({ name: f.name.replace(/\.[^.]+$/, "") + ".pdf", bytes, pdf, first: canvas });
    } catch (error: any) { setErrorMsg(error.message); } finally { setProgress(null); }
  };

  const apply = async () => {
    if (!file) return;
    if (!style.text.trim()) { setErrorMsg("Enter the watermark text first."); return; }
    setErrorMsg(null); setProgress("Adding watermark…");
    try {
      let output: Uint8Array;
      if (burn) {
        const pages: ScanPage[] = [];
        await forEachPage(file.pdf, 200, async (canvas, width, height, page) => {
          setProgress(`Merging page ${page} of ${file.pdf.numPages}…`);
          drawWatermark(canvas.getContext("2d")!, canvas.width, canvas.height, style);
          pages.push({ width, height, jpeg: await canvasBytes(canvas, "image/jpeg", 0.88) });
        });
        output = await buildScanPdf(pages);
      } else {
        // One transparent layer per page size, reused across pages.
        const layers = new Map<string, Uint8Array>(), stamps = [];
        for (let page = 1; page <= file.pdf.numPages; page++) {
          const { width, height } = (await file.pdf.getPage(page)).getViewport({ scale: 1 });
          const key = `${Math.round(width)}x${Math.round(height)}`;
          if (!layers.has(key)) {
            const scale = Math.min(2, 2400 / Math.max(width, height)), canvas = newCanvas(width * scale, height * scale);
            drawWatermark(canvas.getContext("2d")!, canvas.width, canvas.height, style);
            layers.set(key, await canvasBytes(canvas, "image/png"));
          }
          stamps.push({ id: page, page, x: 0, y: 0, w: 1, h: 1, png: layers.get(key)! });
        }
        output = await stampImages(file.bytes, stamps).catch(() => { throw new Error("This PDF restricts editing. Unlock it first, or tick “Merge the watermark into the page”."); });
      }
      setDownloadUrl(URL.createObjectURL(new Blob([output as BlobPart], { type: "application/pdf" })));
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error?.message || "The watermark could not be added. Your original is unchanged.");
    } finally { setProgress(null); }
  };
  const pill = (on: boolean) => `px-3 py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap ${on ? "bg-violet-600 text-white border-violet-600" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"><fieldset disabled={busy} className="contents" aria-busy={busy}>
      <div className="text-center space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm"><ShieldCheck className="w-4 h-4 text-emerald-600" /> For PDFs and ID photos</div>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight">Add Watermark <span className="text-violet-600">to PDF</span></h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">Mark an Aadhaar, passport or contract copy with “FOR KYC ONLY”, “CONFIDENTIAL” or your own words before you share it. Free, with nothing uploaded.</p>
      </div>

      <AdPlaceholder slot="top-leaderboard" format="horizontal" />

      <div className="mt-8 bubble-card p-5 sm:p-8">
        {!file ? <PdfDropzone title="Select or drop a PDF or photo" hint="PDF, JPG, PNG or WebP. A photo of an ID becomes a one-page PDF." accept=".pdf,application/pdf,image/jpeg,image/png,image/webp" onFile={openFile} /> : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0"><FileText className="w-5 h-5 text-violet-600 shrink-0" /><p className="text-xs font-bold text-slate-900 truncate">{file.name}</p></div>
                <button type="button" onClick={() => setFile(null)} className="text-xs text-slate-600 hover:text-rose-600 font-semibold whitespace-nowrap">Change file</button>
              </div>
              <div className="space-y-3">
                <h2 className="font-display font-bold text-base text-slate-900">1. Write the watermark</h2>
                <div className="flex flex-wrap gap-2">{PRESETS.map((text) => <button key={text} type="button" onClick={() => { setStyle({ ...style, text }); if (text === "FOR KYC ONLY") setBurn(true); }} className={pill(style.text === text)}>{text}</button>)}</div>
                <textarea aria-label="Watermark text" rows={3} maxLength={160} value={style.text} onChange={(e) => setStyle({ ...style, text: e.target.value })} className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900" />
                <button type="button" onClick={() => setStyle({ ...style, text: `${style.text.trim()}\n${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` })} className="px-4 py-2 rounded-full text-xs btn-bubble btn-bubble-secondary gap-1.5 whitespace-nowrap"><CalendarDays className="w-4 h-4" />Add today’s date</button>
              </div>
              <div className="space-y-4 text-xs text-slate-700">
                <h2 className="font-display font-bold text-base text-slate-900">2. Adjust the look</h2>
                <div className="flex flex-wrap gap-2">{COLORS.map((c) => <button key={c.value} type="button" aria-pressed={style.color === c.value} onClick={() => setStyle({ ...style, color: c.value })} className={pill(style.color === c.value)}>{c.name}</button>)}</div>
                <label className="block font-bold">Strength: {Math.round(style.opacity * 100)}%<input type="range" min={10} max={60} value={Math.round(style.opacity * 100)} onChange={(e) => setStyle({ ...style, opacity: Number(e.target.value) / 100 })} className="mt-2 w-full accent-violet-600" /></label>
                <label className="block font-bold">Text size: {style.size}<input type="range" min={3} max={16} value={style.size} onChange={(e) => setStyle({ ...style, size: Number(e.target.value) })} className="mt-2 w-full accent-violet-600" /></label>
                <label className="flex items-start gap-2"><input type="checkbox" checked={style.repeat} onChange={(e) => setStyle({ ...style, repeat: e.target.checked })} className="mt-0.5 accent-violet-600" /><span><strong>Repeat across the page.</strong> Harder to crop out than one line in the middle.</span></label>
                <label className="flex items-start gap-2"><input type="checkbox" checked={burn} onChange={(e) => setBurn(e.target.checked)} className="mt-0.5 accent-violet-600" /><span><strong>Merge the watermark into the page.</strong> Best for ID copies: it cannot be lifted off as a separate layer. Text on the page will no longer be selectable.</span></label>
              </div>
              <button type="button" onClick={apply} className="w-full py-3.5 rounded-full text-sm btn-bubble btn-bubble-violet gap-2">{busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Stamp className="w-4 h-4" />}{progress ?? "Create watermarked PDF"}</button>
              {downloadUrl && (
                <div role="status" className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <p className="text-sm font-bold text-slate-900">Your watermarked PDF is ready</p>
                  <a href={downloadUrl} download={`watermarked_${file.name}`} className="w-full py-3 text-sm btn-bubble btn-bubble-emerald gap-2"><Download className="w-4 h-4" />Download PDF</a>
                  <NextSteps from="/pdf/watermark" />
                </div>
              )}
            </div>
            <figure className="lg:col-span-7 space-y-2">
              <canvas ref={preview} role="img" aria-label="Preview of page 1 with the watermark" className="w-full rounded-xl border border-slate-300 shadow-sm" />
              <figcaption className="text-xs text-slate-600 text-center">Preview of page 1{file.pdf.numPages > 1 ? `. The watermark goes on all ${file.pdf.numPages} pages.` : ""}</figcaption>
            </figure>
          </div>
        )}
        {errorMsg && <div role="alert" className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-3"><AlertCircle className="w-5 h-5 shrink-0" /><span>{errorMsg}</span></div>}
      </div>

      <AdPlaceholder slot="mid-rectangle" format="rectangle" />
    </fieldset></div>
  );
}
