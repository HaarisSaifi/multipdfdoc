"use client";

import React, { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

export function PdfDropzone({ title, hint, onFile, accept = ".pdf,application/pdf" }: { title: string; hint: string; onFile: (file: File) => void; accept?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.current?.click(); } }}
      onClick={() => input.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setActive(true); }}
      onDragLeave={() => setActive(false)}
      onDrop={(e) => { e.preventDefault(); setActive(false); if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]); }}
      className={`bubble-dropzone p-8 sm:p-12 text-center cursor-pointer ${active ? "drag-active" : ""}`}
    >
      <input ref={input} type="file" accept={accept} className="hidden" onClick={(e) => e.stopPropagation()} onChange={(e) => { const file = e.target.files?.[0]; e.target.value = ""; if (file) onFile(file); }} />
      <div className="w-16 h-16 mx-auto rounded-3xl bg-white border border-violet-200 flex items-center justify-center shadow-sm mb-5">
        <UploadCloud className="w-8 h-8 text-violet-600 animate-bounce" />
      </div>
      <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 mb-2">{title}</h2>
      <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">{hint}</p>
    </div>
  );
}
