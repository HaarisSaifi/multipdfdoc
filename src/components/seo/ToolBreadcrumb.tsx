import { JsonLd } from "./JsonLd";

const guides: Record<string, { href: string; label: string }[]> = {
  "/pdf/flatten": [
    { href: "/blog/remove-pdf-metadata-author-location", label: "Remove PDF Metadata" },
    { href: "/blog/flatten-fillable-pdf-lock-answers", label: "Flatten a Fillable PDF" }
  ],
  "/pdf/watermark": [
    { href: "/blog/watermark-aadhaar-passport-for-kyc-only", label: "Watermark an ID Copy" },
    { href: "/blog/password-protect-pdf-before-emailing", label: "Email a Locked PDF" }
  ],
  "/pdf/grayscale": [
    { href: "/blog/black-and-white-pdf-court-filing", label: "Black and White Court PDFs" },
    { href: "/blog/compress-scanned-bank-statement-pdf", label: "Compress a Bank Statement" }
  ],
  "/pdf/sign": [
    { href: "/blog/sign-pdf-without-uploading", label: "When is a simple e-signature enough?" },
    { href: "/blog/sign-w9-pdf-irs-electronic-signature-rules", label: "Sign a W-9 under the new IRS rules" },
    { href: "/blog/flatten-fillable-pdf-lock-answers", label: "Flatten a Fillable PDF" }
  ],
  "/pdf/redact": [
    { href: "/blog/redact-pdf-black-box-not-enough", label: "Test whether a redaction can be undone" },
    { href: "/blog/redact-bank-statement-rental-application", label: "What to hide on a bank statement" },
    { href: "/blog/remove-pdf-metadata-author-location", label: "Remove PDF Metadata" }
  ],
  "/calc/freelance-tax": [
    { href: "/blog/freelance-hourly-rate-1099-tax", label: "Set an hourly rate that covers 1099 tax" },
    { href: "/blog/sign-w9-pdf-irs-electronic-signature-rules", label: "Sign the W-9 your client asks for" },
    { href: "/blog/quarterly-estimated-tax-checklist-1099-2027", label: "2027 Quarterly Tax Dates" }
  ],
  "/pdf/page-numbers": [{ href: "/blog/pdf-page-numbers-skip-cover", label: "Start numbering after the cover" },
    { href: "/blog/black-and-white-pdf-court-filing", label: "Black and White Court PDFs" }
  ],
  "/pdf/to-text": [{ href: "/blog/extract-text-mixed-scanned-pdf", label: "Recover missing text from a mixed PDF" },
    { href: "/blog/ocr-rotated-locked-scanned-pdf", label: "Fix OCR on Sideways Scans" },
    { href: "/blog/extract-invoice-line-items-from-pdf", label: "Invoice Lines to a Spreadsheet" }
  ],
  "/pdf/compress": [
    { href: "/blog/compress-pdf-200kb-uscis-passport-guide", label: "Check portal file-size requirements & USCIS limits" },
    { href: "/blog/pdf-compression-keep-text-selectable", label: "Keep text selectable when compressing" },
    { href: "/blog/compress-scanned-bank-statement-pdf", label: "Compress a Bank Statement" },
    { href: "/blog/nvc-4mb-limit-combine-documents", label: "NVC 4 MB Upload Guide" }
  ],
  "/pdf/merge": [{ href: "/blog/zero-knowledge-pdf-privacy-cloud-converter-risks", label: "Check how local PDF processing works" },
    { href: "/blog/nvc-4mb-limit-combine-documents", label: "NVC 4 MB Upload Guide" }
  ],
  "/pdf/split": [{ href: "/blog/pdf-compression-keep-text-selectable", label: "Choose splitting or compression for a size limit" },
    { href: "/blog/compress-scanned-bank-statement-pdf", label: "Compress a Bank Statement" },
    { href: "/blog/extract-invoice-line-items-from-pdf", label: "Invoice Lines to a Spreadsheet" }
  ],
  "/pdf/organize": [{ href: "/blog/pdf-page-numbers-skip-cover", label: "Finish page order before numbering" },
    { href: "/blog/ocr-rotated-locked-scanned-pdf", label: "Fix OCR on Sideways Scans" }
  ],
  "/pdf/protect": [
    { href: "/blog/zero-knowledge-pdf-privacy-cloud-converter-risks", label: "Understand the document privacy boundary" },
    { href: "/blog/redact-pdf-black-box-not-enough", label: "Hide details a password does not protect" },
    { href: "/blog/password-protect-pdf-before-emailing", label: "Email a Locked PDF" }
  ],
  "/pdf/unlock": [{ href: "/blog/zero-knowledge-pdf-privacy-cloud-converter-risks", label: "Understand local document handling" },
    { href: "/blog/ocr-rotated-locked-scanned-pdf", label: "Fix OCR on Sideways Scans" }
  ],
  "/pdf/to-image": [{ href: "/blog/pdf-compression-keep-text-selectable", label: "Understand what changes when pages become images" }],
  "/pdf/from-image": [{ href: "/blog/extract-text-mixed-scanned-pdf", label: "Extract a transcript from printed-English images" },
    { href: "/blog/nvc-4mb-limit-combine-documents", label: "NVC 4 MB Upload Guide" }
  ],
  "/invoice": [
    { href: "/blog/freelance-invoice-payment-terms-guide", label: "Write clear invoice payment terms & 1099-NEC rules" },
    { href: "/blog/invoice-discount-before-or-after-tax", label: "Apply a discount before or after tax" },
    { href: "/blog/net-30-due-date-examples", label: "Net 30 Due Dates" }
  ],
  "/receipt": [
    { href: "/blog/freelance-invoice-payment-terms-guide", label: "Keep invoices and expense records distinct" },
    { href: "/blog/freelance-hourly-rate-1099-tax", label: "Build expenses into your hourly rate" },
    { href: "/blog/business-expense-records-receipts-rules", label: "Receipt or Expense Log?" }
  ],
  "/calc/gpa": [{ href: "/blog/weighted-vs-unweighted-gpa-college-admissions", label: "Compare weighted and unweighted GPA rules" },
    { href: "/blog/what-do-i-need-on-my-final-exam", label: "What Do I Need on My Final?" }
  ],
  "/calc/final-grade": [{ href: "/blog/weighted-vs-unweighted-gpa-college-admissions", label: "Understand grading scales and admissions thresholds" },
    { href: "/blog/what-do-i-need-on-my-final-exam", label: "What Do I Need on My Final?" }
  ],
  "/calc/words-to-pages": [{ href: "/blog/freelance-invoice-payment-terms-guide", label: "Estimating document length for project billing" }],
  "/pdf/college-application-binder": [{ href: "/blog/weighted-vs-unweighted-gpa-college-admissions", label: "Understand preliminary and cumulative GPA on transcripts" },
    { href: "/blog/combine-application-documents-pdf-under-2mb", label: "Application PDF Under 2MB" }
  ],
  "/image/portal-resizer": [
    { href: "/blog/signature-photo-resize-100kb-50kb-exam-portals", label: "Resize signature & photo to 100KB, 80KB or 50KB" },
    { href: "/blog/increase-signature-photo-size-kb", label: "File too small? Increase the KB" },
    { href: "/blog/compress-pdf-200kb-uscis-passport-guide", label: "Check government portal upload limits" },
    { href: "/blog/ds-160-us-visa-photo-600x600-240kb", label: "DS-160 Photo Rules" },
    { href: "/blog/3-5-x-4-5-cm-photo-size-in-pixels", label: "3.5 × 4.5 cm in Pixels" }
  ]
};

/** Internal linking mesh: every tool links to the next likely step in a real workflow. */
const T: Record<string, string> = {
  "/pdf/merge": "Merge PDF", "/pdf/split": "Split PDF", "/pdf/compress": "Compress PDF", "/pdf/organize": "Rotate & organize",
  "/pdf/page-numbers": "Add page numbers", "/pdf/protect": "Password-protect PDF", "/pdf/unlock": "Unlock PDF",
  "/pdf/to-image": "PDF to JPG/PNG", "/pdf/from-image": "Images to PDF", "/pdf/to-text": "PDF & image OCR",
  "/pdf/college-application-binder": "Application PDF binder", "/image/portal-resizer": "Photo & signature resizer",
  "/pdf/sign": "Sign PDF", "/pdf/redact": "Redact PDF", "/pdf/flatten": "Flatten & clean PDF",
  "/pdf/watermark": "Watermark PDF", "/pdf/grayscale": "PDF to black & white", "/calc/freelance-tax": "Freelance rate & 1099 tax",
  "/invoice": "PDF invoice generator", "/receipt": "Expense record", "/calc/gpa": "GPA & preliminary GPA calculator",
  "/calc/final-grade": "Final grade calculator", "/calc/words-to-pages": "Words to pages",
};
const related: Record<string, string[]> = {
  "/pdf/flatten": ["/pdf/redact", "/pdf/sign", "/pdf/protect", "/pdf/compress"],
  "/pdf/watermark": ["/pdf/redact", "/pdf/from-image", "/pdf/protect", "/pdf/compress"],
  "/pdf/grayscale": ["/pdf/compress", "/pdf/page-numbers", "/pdf/split", "/pdf/merge"],
  "/pdf/sign": ["/pdf/redact", "/pdf/protect", "/pdf/merge", "/invoice", "/pdf/flatten"],
  "/pdf/redact": ["/pdf/sign", "/pdf/protect", "/pdf/split", "/pdf/merge", "/pdf/flatten"],
  "/calc/freelance-tax": ["/invoice", "/receipt", "/pdf/sign"],
  "/pdf/merge": ["/pdf/sign", "/pdf/compress", "/pdf/organize", "/pdf/page-numbers", "/pdf/college-application-binder"],
  "/pdf/split": ["/pdf/redact", "/pdf/merge", "/pdf/organize", "/pdf/compress"],
  "/pdf/compress": ["/pdf/merge", "/pdf/split", "/image/portal-resizer", "/pdf/college-application-binder", "/pdf/grayscale"],
  "/pdf/organize": ["/pdf/merge", "/pdf/split", "/pdf/page-numbers"],
  "/pdf/page-numbers": ["/pdf/merge", "/pdf/organize", "/pdf/protect", "/pdf/grayscale"],
  "/pdf/protect": ["/pdf/redact", "/pdf/sign", "/pdf/unlock", "/pdf/compress", "/pdf/watermark"],
  "/pdf/unlock": ["/pdf/sign", "/pdf/redact", "/pdf/protect", "/pdf/merge"],
  "/pdf/to-image": ["/pdf/from-image", "/image/portal-resizer", "/pdf/to-text"],
  "/pdf/from-image": ["/pdf/to-image", "/pdf/compress", "/pdf/college-application-binder", "/pdf/watermark"],
  "/pdf/to-text": ["/pdf/to-image", "/pdf/split", "/pdf/merge"],
  "/pdf/college-application-binder": ["/pdf/compress", "/image/portal-resizer", "/calc/gpa", "/pdf/page-numbers"],
  "/image/portal-resizer": ["/pdf/college-application-binder", "/pdf/from-image", "/pdf/compress"],
  "/invoice": ["/calc/freelance-tax", "/receipt", "/pdf/sign", "/pdf/protect"],
  "/receipt": ["/invoice", "/calc/freelance-tax", "/pdf/from-image", "/pdf/merge"],
  "/calc/gpa": ["/calc/final-grade", "/pdf/college-application-binder", "/image/portal-resizer"],
  "/calc/final-grade": ["/calc/gpa", "/calc/words-to-pages"],
  "/calc/words-to-pages": ["/calc/final-grade", "/pdf/page-numbers", "/pdf/to-text"],
};

export function ToolBreadcrumb({ name, href }: { name: string; href: string }) {
  const fullUrl = "https://multipdfdoc.com" + href;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://multipdfdoc.com/" },
      { "@type": "ListItem", position: 2, name, item: fullUrl }
    ]
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${name} — MultiPDF Doc`,
    url: fullUrl,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript and modern browser support",
    offers: {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    featureList: "100% In-Browser Local Processing, Zero Server Uploads, Complete File Privacy",
    publisher: {
      "@type": "Organization",
      name: "MultiPDF Doc",
      url: "https://multipdfdoc.com"
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <a href="/" className="underline whitespace-nowrap">Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{name}</span>
      </nav>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={softwareAppSchema} />
      {related[href] && (
        <nav aria-label="Related tools" className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 whitespace-nowrap">Related tools:</span>
          {related[href].map(link => (
            <a key={link} href={link} className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-violet-300 hover:text-violet-700 whitespace-nowrap shadow-sm transition-colors">
              {T[link]}
            </a>
          ))}
        </nav>
      )}
      {guides[href] && (
        <p className="mt-3 text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-2">
          <span>Practical help:</span>
          {guides[href].map(guide => (
            <a key={guide.href} href={guide.href} className="text-violet-700 underline">
              {guide.label}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

