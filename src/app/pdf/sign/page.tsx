"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, CalendarDays, CheckCircle2, Download, FileText, PenLine, RefreshCw, ShieldCheck, Type, Upload } from "lucide-react";
import { AdPlaceholder } from "@/components/ads/AdPlaceholder";
import { PageStage } from "@/components/pdf/PageStage";
import { PdfDropzone } from "@/components/pdf/PdfDropzone";
import { useDownloadUrl } from "@/lib/use-download-url";
import { stampImages, type PageBox } from "@/lib/pdf/stamp-images";
import { openPdf } from "@/lib/pdf/render-page";

type Mode = "draw" | "type" | "upload";
interface Stamp extends PageBox { src: string; name: string }

const INKS = [{ name: "Black", value: "#0F172A" }, { name: "Blue", value: "#1D4ED8" }];
const SCRIPT = '"Segoe Script", "Brush Script MT", "Snell Roundhand", cursive';

function newCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  return canvas;
}

/** Crop transparent margins. Returns null when nothing was drawn. */
function trim(source: HTMLCanvasElement): HTMLCanvasElement | null {
  const { width, height } = source, data = source.getContext("2d")!.getImageData(0, 0, width, height).data;
  let left = width, top = height, right = -1, bottom = -1;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (data[(y * width + x) * 4 + 3] > 12) {
    if (x < left) left = x; if (x > right) right = x; if (y < top) top = y; if (y > bottom) bottom = y;
  }
  if (right < 0) return null;
  const out = newCanvas(right - left + 9, bottom - top + 9);
  out.getContext("2d")!.drawImage(source, 4 - left, 4 - top);
  return out;
}

function textCanvas(text: string, font: string, color: string) {
  const size = Math.min(120, 3600 / Math.max(1, text.length)), canvas = newCanvas(4000, 300), ctx = canvas.getContext("2d")!;
  ctx.font = `${size}px ${font}`; ctx.fillStyle = color; ctx.textBaseline = "middle";
  ctx.fillText(text, 80, 150, 3800);
  return trim(canvas);
}

/** Turn light paper transparent so a photographed signature does not cover the form underneath. */
async function photoCanvas(file: File, removePaper: boolean) {
  const bitmap = await createImageBitmap(file).catch(() => { throw new Error("Choose a JPG, PNG or WebP image of your signature."); });
  const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
  const canvas = newCanvas(Math.max(1, Math.round(bitmap.width * scale)), Math.max(1, Math.round(bitmap.height * scale))), ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  if (removePaper) {
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height), d = image.data;
    for (let i = 0; i < d.length; i += 4) {
      const light = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      d[i + 3] = Math.min(d[i + 3], Math.max(0, Math.min(255, (170 - light) * 5)));
    }
    ctx.putImageData(image, 0, 0);
  }
  return trim(canvas);
}

/** Government forms often carry a "usage rights" signature (UR3), which is not a person's signature. */
function isDigitallySigned(bytes: Uint8Array) {
  const text = new TextDecoder("latin1").decode(bytes);
  return text.includes("/ByteRange") && !text.includes("/UR3");
}

export default function SignPdfPage() {
  const [file, setFile] = useState<{ name: string; bytes: Uint8Array; pdf: any; pages: number; signed: boolean } | null>(null);
  const [page, setPage] = useState(1);
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const [mode, setMode] = useState<Mode>("draw");
  const [ink, setInk] = useState(INKS[0].value);
  const [typed, setTyped] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [removePaper, setRemovePaper] = useState(true);
  const [date, setDate] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useDownloadUrl();
  const pad = useRef<HTMLCanvasElement>(null), last = useRef<{ x: number; y: number } | null>(null), nextId = useRef(1);

  // The local date is only known in the browser, not when the page is exported.
  useEffect(() => { setDate(new Date().toLocaleDateString("en-US")); }, []);
  useEffect(() => { setDownloadUrl(null); }, [stamps, setDownloadUrl]);
  useEffect(() => () => { file?.pdf.destroy(); }, [file]);

  const openFile = async (f: File) => {
    setErrorMsg(null); setBusy(true);
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const pdf = await openPdf(bytes);
      setFile({ name: f.name, bytes, pdf, pages: pdf.numPages, signed: isDigitallySigned(bytes) });
      setPage(1); setStamps([]);
    } catch (error: any) { setErrorMsg(error.message); } finally { setBusy(false); }
  };

  const padPoint = (e: React.PointerEvent) => {
    const r = pad.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 1000, y: ((e.clientY - r.top) / r.height) * 320 };
  };
  const stroke = (e: React.PointerEvent) => {
    if (!last.current) return;
    const ctx = pad.current!.getContext("2d")!, p = padPoint(e);
    ctx.strokeStyle = ink; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last.current = p;
  };
  const clearPad = () => pad.current?.getContext("2d")!.clearRect(0, 0, 1000, 320);

  const place = async (make: () => HTMLCanvasElement | null | Promise<HTMLCanvasElement | null>, name: string, width: number, empty: string) => {
    if (!file) return;
    setErrorMsg(null);
    try {
      const canvas = await make();
      if (!canvas) { setErrorMsg(empty); return; }
      const shape = (await file.pdf.getPage(page)).getViewport({ scale: 1 });
      const tall = (canvas.height / canvas.width) * (shape.width / shape.height);
      const fit = Math.min(1, 0.4 / (width * tall)), w = width * fit, h = w * tall, offset = (stamps.filter((s) => s.page === page).length % 5) * 0.05;
      setStamps([...stamps, { id: nextId.current++, page, x: 0.08 + offset, y: Math.min(0.75 + offset, 1 - h), w, h, src: canvas.toDataURL("image/png"), name }]);
      // On small screens the page sits below the controls, so show where the item landed.
      if (window.innerWidth < 1024) document.querySelector("[data-stage]")?.scrollIntoView({ block: "center" });
    } catch (error: any) { setErrorMsg(error.message); }
  };
  const addSignature = () => place(
    () => (mode === "draw" ? trim(pad.current!) : mode === "type" ? textCanvas(typed.trim(), SCRIPT, ink) : photo ? photoCanvas(photo, removePaper) : null),
    "Signature", 0.3,
    mode === "draw" ? "Draw your signature in the box first." : mode === "type" ? "Type your name first." : photo ? "No dark ink was found in this image. Turn off paper removal or use a clearer photo." : "Choose a signature image first.",
  );

  const save = async () => {
    if (!file || !stamps.length) return;
    setBusy(true); setErrorMsg(null);
    try {
      const images = new Map<string, Uint8Array>();
      for (const { src } of stamps) if (!images.has(src)) images.set(src, Uint8Array.from(atob(src.split(",")[1]), (c) => c.charCodeAt(0)));
      const output = await stampImages(file.bytes, stamps.map((s) => ({ ...s, png: images.get(s.src)! })));
      setDownloadUrl(URL.createObjectURL(new Blob([output as BlobPart], { type: "application/pdf" })));
    } catch (error) {
      console.error(error);
      setErrorMsg("This PDF could not be signed. It may restrict editing or use an unsupported structure; unlock it or export a fresh copy first.");
    } finally { setBusy(false); }
  };

  const tabs = [{ id: "draw", label: "Draw", icon: PenLine }, { id: "type", label: "Type", icon: Type }, { id: "upload", label: "Upload", icon: Upload }] as const;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"><fieldset disabled={busy} className="contents" aria-busy={busy}>
      <div className="text-center space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Signed on your device
        </div>
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 tracking-tight">Sign PDF <span className="text-violet-600">Without Uploading</span></h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">Draw, type or upload your signature, place it on any page, add the date and download the signed PDF. Free, with no account and no watermark.</p>
      </div>

      <AdPlaceholder slot="top-leaderboard" format="horizontal" />

      <div className="mt-8 bubble-card p-5 sm:p-8">
        {!file ? <PdfDropzone title="Select or drop a PDF to sign" hint="Your contract, form or letter opens in this browser tab only. It is never sent to a server." onFile={openFile} /> : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0"><FileText className="w-5 h-5 text-violet-600 shrink-0" /><p className="text-xs font-bold text-slate-900 truncate">{file.name}</p></div>
                <button type="button" onClick={() => setFile(null)} className="text-xs text-slate-600 hover:text-rose-600 font-semibold whitespace-nowrap">Change file</button>
              </div>
              {file.signed && <p role="status" className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">This PDF already contains a certificate-based digital signature. Any edit, including this one, will make that signature show as invalid. Ask the sender how they want it countersigned.</p>}

              <div className="space-y-4">
                <h2 className="font-display font-bold text-base text-slate-900">1. Create your signature</h2>
                <div className="grid grid-cols-3 gap-2">
                  {tabs.map(({ id, label, icon: Icon }) => (
                    <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={`py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap ${mode === id ? "bg-violet-600 text-white border-violet-600" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`}><Icon className="w-3.5 h-3.5" />{label}</button>
                  ))}
                </div>
                {mode !== "upload" && (
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <span className="font-bold">Ink:</span>
                    {INKS.map((c) => <button key={c.value} type="button" aria-pressed={ink === c.value} onClick={() => setInk(c.value)} className={`px-3 py-1.5 rounded-full border font-semibold flex items-center gap-1.5 whitespace-nowrap ${ink === c.value ? "border-violet-500 bg-violet-50" : "border-slate-200 bg-white"}`}><span className="w-3 h-3 rounded-full" style={{ background: c.value }} />{c.name}</button>)}
                  </div>
                )}
                {/* Kept mounted so switching tabs does not erase the drawing. */}
                <div className={mode === "draw" ? "space-y-2" : "hidden"}>
                  <canvas
                    ref={pad} width={1000} height={320} role="img" aria-label="Signature drawing area. If you cannot draw, use the Type option."
                    onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = padPoint(e); stroke(e); }}
                    onPointerMove={stroke} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}
                    style={{ touchAction: "none" }} className="w-full rounded-2xl border-2 border-dashed border-violet-300 bg-white cursor-crosshair"
                  />
                  <button type="button" onClick={clearPad} className="text-xs font-semibold text-slate-600 underline">Clear drawing</button>
                </div>
                {mode === "type" && <input aria-label="Name to use as a typed signature" value={typed} maxLength={60} onChange={(e) => setTyped(e.target.value)} placeholder="Your full name" style={{ fontFamily: SCRIPT, color: ink }} className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-2xl" />}
                {mode === "upload" && (
                  <div className="space-y-3 text-xs text-slate-700">
                    <input aria-label="Signature image" type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} className="w-full p-3 rounded-2xl bg-slate-50 border border-slate-200" />
                    <label className="flex items-center gap-2 font-semibold"><input type="checkbox" checked={removePaper} onChange={(e) => setRemovePaper(e.target.checked)} className="accent-violet-600" />Remove the white paper background</label>
                  </div>
                )}
                <button type="button" onClick={addSignature} className="w-full py-3 rounded-full text-sm btn-bubble btn-bubble-violet gap-2"><PenLine className="w-4 h-4" />Add signature to page {page}</button>
              </div>

              <div className="space-y-2">
                <h2 className="font-display font-bold text-base text-slate-900">2. Add a date or short note (optional)</h2>
                <div className="flex gap-2">
                  <input aria-label="Date or note to add" value={date} maxLength={80} onChange={(e) => setDate(e.target.value)} className="min-w-0 flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm" />
                  <button type="button" onClick={() => place(() => textCanvas(date.trim(), "Helvetica, Arial, sans-serif", ink), "Date", Math.min(0.8, 0.014 * date.trim().length), "Enter a date first.")} className="px-4 py-2 rounded-full text-xs btn-bubble btn-bubble-secondary gap-1.5 whitespace-nowrap"><CalendarDays className="w-4 h-4" />Add to page</button>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-display font-bold text-base text-slate-900">3. Position and save</h2>
                <p className="text-xs text-slate-600 leading-relaxed">Drag each item into place. Use the violet corner to resize it and the red cross to remove it. {stamps.length ? `${stamps.length} item${stamps.length > 1 ? "s" : ""} placed.` : "Nothing is placed yet."}</p>
                <button type="button" onClick={save} disabled={!stamps.length} className="w-full py-3.5 rounded-full text-sm btn-bubble btn-bubble-violet gap-2 disabled:opacity-50">{busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}{busy ? "Working…" : "Create signed PDF"}</button>
              </div>
              {downloadUrl && (
                <div role="status" className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <p className="text-sm font-bold text-slate-900">Your signed PDF is ready</p>
                  <a href={downloadUrl} download={`signed_${file.name}`} className="w-full py-3 text-sm btn-bubble btn-bubble-emerald gap-2"><Download className="w-4 h-4" />Download signed PDF</a>
                </div>
              )}
            </div>
            <div className="lg:col-span-7">
              <PageStage pdf={file.pdf} pageCount={file.pages} page={page} onPage={setPage} boxes={stamps} onBoxes={setStamps} lockAspect label={(s) => `${s.name} on page ${s.page}`} boxClass="border border-dashed border-violet-500 bg-violet-500/5" renderBox={(s) => <img src={s.src} alt="" draggable={false} className="w-full h-full pointer-events-none" />} onError={setErrorMsg} />
            </div>
          </div>
        )}
        {errorMsg && <div role="alert" className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-3"><AlertCircle className="w-5 h-5 shrink-0" /><span>{errorMsg}</span></div>}
      </div>

      <AdPlaceholder slot="mid-rectangle" format="rectangle" />
    </fieldset></div>
  );
}
