const steps: Record<string, { href: string; label: string }[]> = {
  "/pdf/sign": [{ href: "/pdf/flatten", label: "Strip hidden metadata" }, { href: "/pdf/protect", label: "Protect with a password" }],
  "/pdf/redact": [{ href: "/pdf/protect", label: "Protect with a password" }, { href: "/pdf/compress", label: "Compress under 200KB" }],
  "/pdf/flatten": [{ href: "/pdf/protect", label: "Protect with a password" }, { href: "/pdf/watermark", label: "Add a watermark" }],
  "/pdf/watermark": [{ href: "/pdf/compress", label: "Compress under 200KB" }, { href: "/pdf/protect", label: "Protect with a password" }],
  "/pdf/grayscale": [{ href: "/pdf/compress", label: "Compress to a KB limit" }, { href: "/pdf/page-numbers", label: "Add page numbers" }],
  "/pdf/compress": [{ href: "/pdf/protect", label: "Protect with a password" }, { href: "/pdf/flatten", label: "Strip hidden metadata" }],
  "/pdf/merge": [{ href: "/pdf/page-numbers", label: "Add page numbers" }, { href: "/pdf/compress", label: "Compress to a KB limit" }],
  "/pdf/split": [{ href: "/pdf/redact", label: "Redact private details" }, { href: "/pdf/compress", label: "Compress to a KB limit" }],
  "/pdf/organize": [{ href: "/pdf/page-numbers", label: "Add page numbers" }, { href: "/pdf/merge", label: "Merge with another PDF" }],
  "/pdf/page-numbers": [{ href: "/pdf/sign", label: "Sign the PDF" }, { href: "/pdf/compress", label: "Compress to a KB limit" }],
  "/pdf/protect": [{ href: "/pdf/merge", label: "Merge other PDFs" }, { href: "/pdf/sign", label: "Sign another PDF" }],
  "/pdf/unlock": [{ href: "/pdf/sign", label: "Sign the PDF" }, { href: "/pdf/compress", label: "Compress to a KB limit" }],
  "/pdf/to-image": [{ href: "/image/portal-resizer", label: "Resize to a portal limit" }, { href: "/pdf/from-image", label: "Combine images into a PDF" }],
  "/pdf/from-image": [{ href: "/pdf/compress", label: "Compress to a KB limit" }, { href: "/pdf/watermark", label: "Watermark an ID copy" }],
  "/pdf/college-application-binder": [{ href: "/pdf/compress", label: "Compress to a KB limit" }, { href: "/calc/gpa", label: "Check your GPA" }],
  "/image/portal-resizer": [{ href: "/pdf/from-image", label: "Combine images into a PDF" }, { href: "/pdf/compress", label: "Compress a certificate PDF" }],
  "/invoice": [{ href: "/pdf/protect", label: "Protect with a password" }, { href: "/calc/freelance-tax", label: "Estimate tax on this income" }],
  "/receipt": [{ href: "/pdf/from-image", label: "Turn receipt photos into a PDF" }, { href: "/invoice", label: "Create an invoice" }],
};

/** Two likely follow-up tools, shown once a download is ready. */
export function NextSteps({ from }: { from: string }) {
  return (
    <nav aria-label="Next steps" className="pt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
      <span className="font-bold text-slate-700 whitespace-nowrap">What’s next?</span>
      {steps[from].map(({ href, label }) => <a key={href} href={href} className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-violet-700 font-semibold hover:border-violet-400 whitespace-nowrap shadow-sm transition-colors">{label}</a>)}
    </nav>
  );
}
