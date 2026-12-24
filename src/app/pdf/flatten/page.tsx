"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, Download, FileText, Layers, RefreshCw, ShieldCheck } from "lucide-react";
import { AdPlaceholder } from "@/components/ads/AdPlaceholder";
import { PdfDropzone } from "@/components/pdf/PdfDropzone";
import { NextSteps } from "@/components/seo/NextSteps";
import { cleanPdf, countEditable, findMetadata, isDigitallySigned, type Finding } from "@/lib/pdf/metadata";
import { getPdfToolkit } from "@/lib/pdf/qpdf-toolkit";
import { useDownloadUrl } from "@/lib/use-download-url";

interface Loaded { name: string; bytes: Uint8Array; pages: number; fields: number; comments: number; signed: boolean; findings: Finding[] }

export default function FlattenPdfPage() {
  const [file, setFile] = useState<Loaded | null>(null);
  const [flatten, setFlatten] = useState(true);
  const [strip, setStrip] = useState(true);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useDownloadUrl();
  useEffect(() => { setDownloadUrl(null); }, [file, flatten, strip, setDownloadUrl]);

  const openFile = async (f: File) => {
    setErrorMsg(null); setBusy(true);
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const { PDFDocument } = await import("pdf-lib");
      const doc = await PDFDocument.load(bytes, { updateMetadata: false });
      setFile({ name: f.name, bytes, pages: doc.getPageCount(), signed: isDigitallySigned(bytes), findings: await findMetadata(doc), ...(await countEditable(doc)) });
    } catch {
      setErrorMsg("Unable to read this PDF. If it has a password or editing restrictions, unlock it first. Otherwise check that it opens in a PDF reader.");
    } finally { setBusy(false); }
  };

  const run = async () => {
    if (!file) return;
    setErrorMsg(null); setBusy(true);
    try {
      const output = await cleanPdf(file.bytes, await getPdfToolkit(), { flatten, strip });
      setDownloadUrl(URL.createObjectURL(new Blob([output as BlobPart], { type: "application/pdf" })));
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error?.message || "This PDF could not be processed. Your original is unchanged.");
    } finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"><fieldset disabled={busy} className="contents" aria-busy={busy}>
      <div className="text-center space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Text stays selectable</div>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight">Flatten PDF <span className="text-violet-600">&amp; Remove Metadata</span></h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">Turn form answers and comments into part of the page, and remove the author name, dates, photo location and other hidden data. Your file stays on your device.</p>
      </div>

      <AdPlaceholder slot="top-leaderboard" format="horizontal" />

      <div className="mt-8 bubble-card p-5 sm:p-8">
        {!file ? <PdfDropzone title="Select or drop a PDF to check" hint="See what is hidden in the file first, then choose what to remove. Nothing is uploaded." onFile={openFile} /> : (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0"><FileText className="w-5 h-5 text-violet-600 shrink-0" /><p className="text-xs font-bold text-slate-900 truncate">{file.name}</p></div>
              <button type="button" onClick={() => setFile(null)} className="text-xs text-slate-600 hover:text-rose-600 font-semibold whitespace-nowrap">Change file</button>
            </div>
            {file.signed && flatten && <p role="status" className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">This PDF has a certificate-based digital signature. Any change will make it show as invalid. Keep the signed original.</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <section aria-labelledby="editable-heading" className="p-5 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-700">
                <h2 id="editable-heading" className="font-display font-bold text-base text-slate-900">Still editable</h2>
                <p>{file.fields} form field{file.fields === 1 ? "" : "s"} and {file.comments} comment{file.comments === 1 ? "" : "s"} or markups on {file.pages} page{file.pages === 1 ? "" : "s"}.</p>
                <label className="flex items-start gap-2 pt-1"><input type="checkbox" checked={flatten} onChange={(e) => setFlatten(e.target.checked)} className="mt-0.5 accent-violet-600" /><span><strong>Flatten forms and comments.</strong> Answers stay visible but can no longer be edited. The text inside closed sticky notes is removed.</span></label>
              </section>
              <section aria-labelledby="hidden-heading" className="p-5 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-700 min-w-0">
                <h2 id="hidden-heading" className="font-display font-bold text-base text-slate-900">Hidden data found</h2>
                {file.findings.length ? <dl className="space-y-1">{file.findings.map(({ label, value }) => <div key={label} className="flex justify-between gap-3"><dt className="shrink-0 max-w-[60%]">{label}</dt><dd className="font-mono font-bold text-slate-900 truncate">{value}</dd></div>)}</dl> : <p>No author, dates or other hidden data was found.</p>}
                <label className="flex items-start gap-2 pt-1"><input type="checkbox" checked={strip} onChange={(e) => setStrip(e.target.checked)} className="mt-0.5 accent-violet-600" /><span><strong>Remove hidden data.</strong> This also removes attached files and scripts.</span></label>
              </section>
            </div>
            <button type="button" onClick={run} disabled={!flatten && !strip} className="w-full py-3.5 rounded-full text-sm btn-bubble btn-bubble-violet gap-2 disabled:opacity-50">{busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Layers className="w-4 h-4" />}{busy ? "Working…" : "Clean this PDF"}</button>
            {downloadUrl && (
              <div role="status" className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <p className="text-sm font-bold text-slate-900">Your clean PDF is ready</p>
                <p className="text-xs text-slate-700">Checked after saving:{flatten ? " no editable fields or comments remain" : ""}{flatten && strip ? ", and" : ""}{strip ? " no hidden data from the list above remains" : ""}.</p>
                <a href={downloadUrl} download={`clean_${file.name}`} className="px-8 py-3 text-sm btn-bubble btn-bubble-emerald gap-2"><Download className="w-4 h-4" />Download clean PDF</a>
                <NextSteps from="/pdf/flatten" />
              </div>
            )}
          </div>
        )}
        {errorMsg && <div role="alert" className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-3"><AlertCircle className="w-5 h-5 shrink-0" /><span>{errorMsg}</span></div>}
      </div>

      <AdPlaceholder slot="mid-rectangle" format="rectangle" />
    </fieldset></div>
  );
}
