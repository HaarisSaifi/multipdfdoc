"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Contrast, Download, FileText, RefreshCw, ShieldCheck } from "lucide-react";
import { AdPlaceholder } from "@/components/ads/AdPlaceholder";
import { PdfDropzone } from "@/components/pdf/PdfDropzone";
import { NextSteps } from "@/components/seo/NextSteps";
import { canvasBytes, forEachPage, openPdf, renderPdfPage } from "@/lib/pdf/render-page";
import { buildScanPdf, toBits, toGray, type ScanPage } from "@/lib/pdf/scan-pdf";
import { useDownloadUrl } from "@/lib/use-download-url";

type Mode = "gray" | "bw";
const size = (bytes: number) => (bytes < 1048576 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / 1048576).toFixed(2)} MB`);

export default function GrayscalePdfPage() {
  const [file, setFile] = useState<{ name: string; bytes: number; pdf: any; first: HTMLCanvasElement } | null>(null);
  const [mode, setMode] = useState<Mode>("gray");
  const [threshold, setThreshold] = useState(160);
  const [progress, setProgress] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [outputSize, setOutputSize] = useState(0);
  const [downloadUrl, setDownloadUrl] = useDownloadUrl();
  const preview = useRef<HTMLCanvasElement>(null);
  const busy = progress !== null;

  useEffect(() => { setDownloadUrl(null); }, [file, mode, threshold, setDownloadUrl]);
  useEffect(() => () => { file?.pdf.destroy(); }, [file]);
  useEffect(() => {
    if (!file || !preview.current) return;
    const canvas = preview.current, ctx = canvas.getContext("2d")!;
    canvas.width = file.first.width; canvas.height = file.first.height;
    ctx.drawImage(file.first, 0, 0);
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height), d = image.data;
    toGray(d);
    if (mode === "bw") for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = d[i] >= threshold ? 255 : 0;
    ctx.putImageData(image, 0, 0);
  }, [file, mode, threshold]);

  const openFile = async (f: File) => {
    setErrorMsg(null); setProgress("Opening…");
    try {
      const pdf = await openPdf(new Uint8Array(await f.arrayBuffer()));
      const { canvas } = await renderPdfPage(pdf, 1, (w, h) => Math.min(1000 / w, Math.sqrt(4e6 / (w * h))));
      setFile({ name: f.name, bytes: f.size, pdf, first: canvas });
    } catch (error: any) { setErrorMsg(error.message); } finally { setProgress(null); }
  };

  const convert = async () => {
    if (!file) return;
    setErrorMsg(null); setProgress("Starting…");
    try {
      const pages: ScanPage[] = [];
      await forEachPage(file.pdf, mode === "bw" ? 300 : 200, async (canvas, width, height, page) => {
        setProgress(`Converting page ${page} of ${file.pdf.numPages}…`);
        const ctx = canvas.getContext("2d")!, image = ctx.getImageData(0, 0, canvas.width, canvas.height);
        if (mode === "bw") pages.push({ width, height, columns: canvas.width, rows: canvas.height, bits: toBits(image.data, canvas.width, canvas.height, threshold) });
        else {
          toGray(image.data);
          ctx.putImageData(image, 0, 0);
          pages.push({ width, height, jpeg: await canvasBytes(canvas, "image/jpeg", 0.75) });
        }
      });
      const output = await buildScanPdf(pages);
      setOutputSize(output.length);
      setDownloadUrl(URL.createObjectURL(new Blob([output as BlobPart], { type: "application/pdf" })));
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error?.message || "This PDF could not be converted. Your original is unchanged.");
    } finally { setProgress(null); }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"><fieldset disabled={busy} className="contents" aria-busy={busy}>
      <div className="text-center space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Converted on your device</div>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight">Convert PDF to <span className="text-violet-600">Black &amp; White</span></h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">Turn a color PDF or scan into grayscale, or into pure black and white for court filing and low-ink printing. Free, with nothing uploaded.</p>
      </div>

      <AdPlaceholder slot="top-leaderboard" format="horizontal" />

      <div className="mt-8 bubble-card p-5 sm:p-8">
        {!file ? <PdfDropzone title="Select or drop a color PDF" hint="Up to 50 pages at a time. Your original is not changed." onFile={openFile} /> : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0"><FileText className="w-5 h-5 text-violet-600 shrink-0" /><p className="text-xs font-bold text-slate-900 truncate">{file.name}</p></div>
                <button type="button" onClick={() => setFile(null)} className="text-xs text-slate-600 hover:text-rose-600 font-semibold whitespace-nowrap">Change file</button>
              </div>
              <div role="radiogroup" aria-label="Conversion type" className="space-y-3 text-xs text-slate-700">
                <label className="flex items-start gap-2 p-4 rounded-2xl border border-slate-200"><input type="radio" name="mode" checked={mode === "gray"} onChange={() => setMode("gray")} className="mt-0.5 accent-violet-600" /><span><strong>Grayscale.</strong> Keeps shades of grey. Best for photos, stamps and shaded tables.</span></label>
                <label className="flex items-start gap-2 p-4 rounded-2xl border border-slate-200"><input type="radio" name="mode" checked={mode === "bw"} onChange={() => setMode("bw")} className="mt-0.5 accent-violet-600" /><span><strong>Black and white only.</strong> Every dot is black or white, at 300 DPI. Best for printed text and court scans.</span></label>
              </div>
              {mode === "bw" && <label className="block text-xs font-bold text-slate-700">Darkness: {threshold}<input type="range" min={60} max={230} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="mt-2 w-full accent-violet-600" /><span className="block mt-1 font-normal text-slate-600">Raise it if thin text disappears. Lower it if shadows turn black.</span></label>}
              <p className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">Pages become images, so text can no longer be selected and links stop working. Keep your original.</p>
              <button type="button" onClick={convert} className="w-full py-3.5 rounded-full text-sm btn-bubble btn-bubble-violet gap-2">{busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Contrast className="w-4 h-4" />}{progress ?? "Convert PDF"}</button>
              {downloadUrl && (
                <div role="status" className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <p className="text-sm font-bold text-slate-900">Your {mode === "bw" ? "black and white" : "grayscale"} PDF is ready</p>
                  <p className="text-xs text-slate-700">{size(file.bytes)} before, {size(outputSize)} now.{outputSize > file.bytes ? " It grew because the original stored its text compactly. If size matters more than color, compress the original instead." : ""}</p>
                  <a href={downloadUrl} download={`${mode === "bw" ? "bw" : "gray"}_${file.name}`} className="w-full py-3 text-sm btn-bubble btn-bubble-emerald gap-2"><Download className="w-4 h-4" />Download PDF</a>
                  <NextSteps from="/pdf/grayscale" />
                </div>
              )}
            </div>
            <figure className="lg:col-span-7 space-y-2">
              <canvas ref={preview} role="img" aria-label="Preview of page 1 after conversion" className="w-full rounded-xl border border-slate-300 shadow-sm" />
              <figcaption className="text-xs text-slate-600 text-center">Preview of page 1</figcaption>
            </figure>
          </div>
        )}
        {errorMsg && <div role="alert" className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-3"><AlertCircle className="w-5 h-5 shrink-0" /><span>{errorMsg}</span></div>}
      </div>

      <AdPlaceholder slot="mid-rectangle" format="rectangle" />
    </fieldset></div>
  );
}
