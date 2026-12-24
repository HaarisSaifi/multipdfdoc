"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { renderPdfPage } from "@/lib/pdf/render-page";
import type { PageBox } from "@/lib/pdf/stamp-images";

interface Props<T extends PageBox> {
  pdf: any;
  pageCount: number;
  page: number;
  onPage: (page: number) => void;
  boxes: T[];
  onBoxes: (boxes: T[]) => void;
  /** When set, dragging on empty page area draws a new box. */
  onDraw?: (box: Omit<PageBox, "id">) => void;
  lockAspect?: boolean;
  label: (box: T) => string;
  boxClass: string;
  renderBox?: (box: T) => React.ReactNode;
  onError: (message: string) => void;
}

const MIN = 0.01;
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** One PDF page with boxes that can be drawn, moved, resized and removed by pointer or keyboard. */
export function PageStage<T extends PageBox>({ pdf, pageCount, page, onPage, boxes, onBoxes, onDraw, lockAspect, label, boxClass, renderBox, onError }: Props<T>) {
  const stage = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null);
  const drag = useRef<{ mode: "draw" | "move" | "size"; box: PageBox; x: number; y: number } | null>(null);
  const [draft, setDraft] = useState<PageBox | null>(null);
  const [loading, setLoading] = useState(true);
  const reportError = useRef(onError);
  reportError.current = onError;

  useEffect(() => {
    let stale = false;
    setLoading(true);
    renderPdfPage(pdf, page, (w, h) => Math.min(1400 / w, Math.sqrt(8e6 / (w * h))))
      .then(({ canvas }) => {
        if (stale) return;
        canvas.style.cssText = "display:block;width:100%;height:auto";
        host.current?.replaceChildren(canvas);
        setLoading(false);
      })
      .catch(() => { if (!stale) reportError.current("This page could not be displayed. Try a smaller or repaired PDF."); });
    return () => { stale = true; };
  }, [pdf, page]);

  const point = (e: React.PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    return { x: clamp((e.clientX - r.left) / r.width, 0, 1), y: clamp((e.clientY - r.top) / r.height, 0, 1) };
  };
  const update = (box: PageBox, change: Partial<PageBox>) => onBoxes(boxes.map((b) => (b.id === box.id ? { ...b, ...change } : b)));
  const moved = (b: PageBox, dx: number, dy: number) => ({ x: clamp(b.x + dx, 0, 1 - b.w), y: clamp(b.y + dy, 0, 1 - b.h) });
  const sized = (b: PageBox, dw: number, dh: number) => {
    if (!lockAspect) return { w: clamp(b.w + dw, MIN, 1 - b.x), h: clamp(b.h + dh, MIN, 1 - b.y) };
    const factor = clamp((b.w + dw) / b.w, 0.02 / b.w, Math.min((1 - b.x) / b.w, (1 - b.y) / b.h));
    return { w: b.w * factor, h: b.h * factor };
  };

  const start = (e: React.PointerEvent, mode: "draw" | "move" | "size", box?: PageBox) => {
    if (e.button !== 0 || loading) return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.stopPropagation();
    const p = point(e);
    drag.current = { mode, box: box ?? { id: 0, page, ...p, w: 0, h: 0 }, ...p };
    stage.current!.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const p = point(e), dx = p.x - d.x, dy = p.y - d.y;
    if (d.mode === "draw") setDraft({ id: 0, page, x: Math.min(d.x, p.x), y: Math.min(d.y, p.y), w: Math.abs(dx), h: Math.abs(dy) });
    else update(d.box, d.mode === "move" ? moved(d.box, dx, dy) : sized(d.box, dx, dy));
  };
  const end = () => {
    // Ignore clicks and tiny accidental strokes.
    if (drag.current?.mode === "draw" && draft && draft.w > MIN / 2 && draft.h > MIN / 2) onDraw?.({ page, x: draft.x, y: draft.y, w: draft.w, h: draft.h });
    drag.current = null;
    setDraft(null);
  };
  const keys = (e: React.KeyboardEvent, box: PageBox) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); onBoxes(boxes.filter((b) => b.id !== box.id)); return; }
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!step) return;
    e.preventDefault();
    const [dx, dy] = step.map((n) => n * 0.005);
    update(box, e.shiftKey ? sized(box, lockAspect ? dx || dy : dx, dy) : moved(box, dx, dy));
  };
  const place = (b: PageBox) => ({ left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%` });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 text-xs font-bold text-slate-700">
        <button type="button" onClick={() => onPage(page - 1)} disabled={page <= 1} className="px-4 py-2 rounded-full btn-bubble btn-bubble-secondary disabled:opacity-40 whitespace-nowrap">← Previous</button>
        <span aria-live="polite" className="whitespace-nowrap">Page {page} of {pageCount}</span>
        <button type="button" onClick={() => onPage(page + 1)} disabled={page >= pageCount} className="px-4 py-2 rounded-full btn-bubble btn-bubble-secondary disabled:opacity-40 whitespace-nowrap">Next →</button>
      </div>
      <div
        ref={stage}
        data-stage={loading ? "loading" : "ready"}
        onPointerDown={onDraw ? (e) => start(e, "draw") : undefined}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        style={{ touchAction: onDraw ? "none" : undefined }}
        className={`relative overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm select-none min-h-[200px] ${onDraw ? "cursor-crosshair" : ""}`}
      >
        <div ref={host} />
        {loading && <p role="status" className="absolute inset-0 flex items-center justify-center bg-white/80 text-xs font-bold text-slate-600">Rendering page…</p>}
        {!loading && boxes.filter((b) => b.page === page).map((box) => (
          <div
            key={box.id}
            role="group"
            tabIndex={0}
            aria-label={`${label(box)}. Arrow keys move, Shift plus arrow keys resize, Delete removes.`}
            onPointerDown={(e) => start(e, "move", box)}
            onKeyDown={(e) => keys(e, box)}
            style={{ ...place(box), touchAction: "none" }}
            className={`absolute cursor-move ${boxClass}`}
          >
            {renderBox?.(box)}
            <button type="button" aria-label={`Remove ${label(box)}`} onClick={() => onBoxes(boxes.filter((b) => b.id !== box.id))} className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-white border border-rose-300 text-rose-600 shadow flex items-center justify-center">
              <X className="w-3.5 h-3.5" />
            </button>
            <span aria-hidden="true" onPointerDown={(e) => start(e, "size", box)} className="absolute -bottom-2 -right-2 w-5 h-5 rounded-full bg-violet-600 border-2 border-white shadow cursor-nwse-resize" />
          </div>
        ))}
        {draft && <div aria-hidden="true" style={place(draft)} className={`absolute ${boxClass}`} />}
      </div>
    </div>
  );
}
