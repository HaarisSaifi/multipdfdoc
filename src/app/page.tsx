import { ShieldCheck, Lock, Zap, Sparkles, ArrowRight, HardDrive, Cpu, Globe, HelpCircle } from "lucide-react";
import { ToolDirectory } from "@/components/layout/ToolDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { AdPlaceholder } from "@/components/ads/AdPlaceholder";

const homeFaqs = [
  {
    "question": "Is MultiPDF Doc free, and are there file limits?",
    "answer": "The current tools have no payment requirement or added watermark. Processing capacity depends on the device, document complexity and the tool. Some tools have explicit batch limits; preserve your sources and try smaller files if processing fails."
  },
  {
    "question": "Are my documents uploaded for standard tools?",
    "answer": "Standard PDF tools process selected document contents locally in your browser. Engine assets may load over the network. Text extraction and scanned OCR also run locally; the static release has no document-upload API."
  },
  {
    "question": "What files can I process?",
    "answer": "The tools work with supported PDF documents and JPEG, PNG or WebP images where indicated. QPDF handles password encryption and decryption. Support for forms, signatures, links and complex PDF features varies by operation; reopen each result and verify the features you need."
  },
  {
    "question": "Will the tools work on a phone?",
    "answer": "The interface adapts to small screens and offers native file selection. Processing depends on browser features and available memory, so large files can fail on a phone. Save your original and try a smaller batch when necessary."
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": "https://multipdfdoc.com/#website", name: "MultiPDF Doc", alternateName: ["MultiPDF", "multipdfdoc", "multipdfdoc.com"], url: "https://multipdfdoc.com/", inLanguage: "en-US", publisher: { "@id": "https://multipdfdoc.com/#organization" } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", "@id": "https://multipdfdoc.com/#organization", name: "MultiPDF Doc", alternateName: "MultiPDF", url: "https://multipdfdoc.com/", description: "Free PDF, invoice, image and student utilities that process files locally in the browser.", logo: { "@type": "ImageObject", url: "https://multipdfdoc.com/apple-touch-icon.png", width: 180, height: 180 }, founder: { "@type": "Person", name: "Haaris Saifi", url: "https://multipdfdoc.com/author/haaris-saifi" }, sameAs: ["https://github.com/HaarisSaifi/multipdfdoc", "https://www.saashub.com/multipdf-doc"] }} />
      {/* Hero Section */}
      <section className="text-center space-y-6 pt-8 pb-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Core tools run locally
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight sm:leading-none">
          Free PDF tools. <span className="text-violet-600">Your files stay with you.</span>
        </h1>

        <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          Sign, redact, merge, split, compress, invoice and calculate directly on your device. Core tools execute locally in JavaScript &amp; WebAssembly at <strong className="text-slate-800">multipdfdoc.com</strong>.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
          <a
            href="/pdf/merge"
            className="px-8 py-4 rounded-full text-sm sm:text-base font-extrabold btn-bubble btn-bubble-violet shadow-clay-pill flex items-center gap-2.5"
          >
            <Sparkles className="w-4 h-4" />
            Launch PDF Merger
          </a>
          <a
            href="/invoice"
            className="px-8 py-4 rounded-full text-sm sm:text-base font-bold btn-bubble btn-bubble-secondary flex items-center gap-2 shadow-clay-pill-secondary whitespace-nowrap"
          >
            Free PDF Invoice Generator
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-sm text-slate-500">Choose a tool, select your file, and download the result. No account, document upload or added watermark.</p>
        {/* Live Architecture Metrics Strip */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-semibold text-slate-500">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-sky-600" />
            <span>Local Browser RAM Execution</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600" />
            <span>0 Bytes Uploaded for Core Tools</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-600" />
            <span>Free core tools • No signup</span>
          </div>
        </div>
      </section>

      {/* AdSense Top Banner Slot */}
      <AdPlaceholder slot="homepage-top" format="horizontal" />

      <ToolDirectory />
      <section className="bubble-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">Step-by-step document &amp; portal guides</h2>
            <p className="text-sm text-slate-600 mt-1">Verify exact file limits, worked calculations, and safe test files before submitting any document.</p>
          </div>
          <a href="/blog" className="text-sm font-semibold text-violet-700 underline whitespace-nowrap">Browse all 31 practical guides →</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <a href="/blog/watermark-aadhaar-passport-for-kyc-only" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">How to Watermark Aadhaar or Passport Copies “FOR KYC ONLY”</span>
            <span className="text-xs text-slate-600 block">What to write on an ID copy, where to put it and when to use masked Aadhaar instead.</span>
          </a>
          <a href="/blog/ds-160-us-visa-photo-600x600-240kb" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">DS-160 Photo Size: 600×600 Pixels, Under 240 KB, No Glasses</span>
            <span className="text-xs text-slate-600 block">Pixels, head size, background and file limit for a US visa photo upload.</span>
          </a>
          <a href="/blog/quarterly-estimated-tax-checklist-1099-2027" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">2027 Quarterly Tax Due Dates: 1099 Freelancer Checklist</span>
            <span className="text-xs text-slate-600 block">All four due dates, the penalty safe harbor and a checklist for each payment.</span>
          </a>
          <a href="/blog/redact-pdf-black-box-not-enough" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Redact a PDF So Text Can’t Be Copied Back</span>
            <span className="text-xs text-slate-600 block">Test a black box in ten seconds, then remove the words for good.</span>
          </a>
          <a href="/blog/sign-w9-pdf-irs-electronic-signature-rules" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Sign a W-9 Electronically Under the New IRS Rules</span>
            <span className="text-xs text-slate-600 block">What clients can accept since December 2026.</span>
          </a>
          <a href="/blog/freelance-hourly-rate-1099-tax" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Set a Freelance Hourly Rate That Covers 1099 Tax</span>
            <span className="text-xs text-slate-600 block">Worked $60,000 example with 2027 figures.</span>
          </a>
          <a href="/blog/signature-photo-resize-100kb-50kb-exam-portals" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Resize Signature &amp; Photo to 100KB, 80KB or 50KB</span>
            <span className="text-xs text-slate-600 block">Clear camera shadows and lock exam portal KB &amp; pixel rules.</span>
          </a>
          <a href="/blog/compress-pdf-200kb-uscis-passport-guide" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Compress PDF to 200KB or Portal Limits</span>
            <span className="text-xs text-slate-600 block">USCIS, CEAC, and passport filing sizes without blurry seals.</span>
          </a>
          <a href="/blog/weighted-vs-unweighted-gpa-college-admissions" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Preliminary GPA vs. Cumulative &amp; Weighted GPA</span>
            <span className="text-xs text-slate-600 block">Worked 6th/7th semester transcript example and free calculator.</span>
          </a>
          <a href="/blog/freelance-invoice-payment-terms-guide" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Freelance Invoice Terms &amp; 2026 1099-NEC Guide</span>
            <span className="text-xs text-slate-600 block">Net 15/30 billing cycles, tax calculations, and free PDF invoices.</span>
          </a>
          <a href="/blog/pdf-page-numbers-skip-cover" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Add PDF Page Numbers Starting on Page 3</span>
            <span className="text-xs text-slate-600 block">Skip title covers and tables of contents with custom start page numbers.</span>
          </a>
          <a href="/blog/pdf-compression-keep-text-selectable" className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 hover:bg-violet-50/40 transition block space-y-1">
            <span className="font-bold text-slate-900 block">Compress PDF While Keeping Text Selectable</span>
            <span className="text-xs text-slate-600 block">Compare structural QPDF lossless optimization vs raster output.</span>
          </a>
        </div>
      </section>


      {/* Comparison Matrix: MultiPDF Doc vs Cloud Converters */}
      <section className="bubble-card p-8 sm:p-12 border border-slate-200/90 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider">
            Architecture Audit
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            Keep private files out of upload queues
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Comparison between traditional cloud-hosted upload services and MultiPDF Doc&apos;s client-side isolation architecture.
          </p>
        </div>

        <div tabIndex={0} role="region" aria-label="Processing and privacy comparison" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-mono text-xs bg-slate-50/50">
                <th className="py-3.5 px-4 rounded-l-xl">Feature &amp; Privacy Architecture</th>
                <th className="py-3.5 px-4 text-emerald-700 font-bold bg-emerald-50/70">MultiPDF Doc (Local Engine)</th>
                <th className="py-3.5 px-4">Upload-based converter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              <tr>
                <td className="py-4 px-4 font-bold flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-sky-600" />
                  Where Core Processing Occurs
                </td>
                <td className="py-4 px-4 text-emerald-800 font-bold bg-emerald-50/30">
                  100% In Browser Memory (Local)
                </td>
                <td className="py-4 px-4 text-slate-600">Remote Cloud Hosting</td>

              </tr>
              <tr>
                <td className="py-4 px-4 font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Server Upload for Standard Tools?
                </td>
                <td className="py-4 px-4 text-emerald-800 font-bold bg-emerald-50/30">
                  NO (0 Bytes Uploaded)
                </td>
                <td className="py-4 px-4 text-rose-600 font-semibold">Yes (Full File Transferred)</td>

              </tr>
              <tr>
                <td className="py-4 px-4 font-bold flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-600" />
                  Task Limits &amp; Paywalls
                </td>
                <td className="py-4 px-4 text-emerald-800 font-bold bg-emerald-50/30">
                  Free; device memory limits apply
                </td>
                <td className="py-4 px-4 text-slate-600">Provider-specific limits</td>

              </tr>
              <tr>
                <td className="py-4 px-4 font-bold flex items-center gap-2">
                  <Lock className="w-4 h-4 text-purple-600" />
                  Where copies may remain
                </td>
                <td className="py-4 px-4 text-emerald-800 font-bold bg-emerald-50/30">
                  Local processing; manage downloaded copies
                </td>
                <td className="py-4 px-4 text-slate-600">Check the provider’s retention policy</td>

              </tr>
              <tr>
                <td className="py-4 px-4 font-bold flex items-center gap-2">
                  <Globe className="w-4 h-4 text-violet-600" />
                  Sharing your output
                </td>
                <td className="py-4 px-4 text-emerald-800 font-bold bg-emerald-50/30">
                  You choose where downloaded files go
                </td>
                <td className="py-4 px-4 text-slate-600">Check provider disclosures</td>

              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Deep Dive Security Whitepaper */}
      <section className="space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold text-violet-600 uppercase tracking-wider">
            Client-Side Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            Technical Specification: In-Browser Memory Isolation
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            How MultiPDF Doc protects sensitive documents, tax filings, and legal contracts from third-party server exposure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div className="bubble-card p-8 border border-slate-200/90 space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-violet-600" />
              How Client-Side Execution Operates
            </h3>
            <p>
              Upload-based converters send documents to a remote service. Storage, processing and retention vary by provider; check its policy before sharing sensitive files.
            </p>
            <p>
              MultiPDF Doc replaces remote server processing with client-side JavaScript, HTML5 Canvas, and WebAssembly (qpdf &amp; Tesseract) running directly inside your browser engine. When you select a document, the byte stream is mapped into your local device&apos;s RAM using ArrayBuffer primitives. Document parsing, encryption, and rendering happen on your local CPU and GPU.
            </p>
          </div>

          <div className="bubble-card p-8 border border-slate-200/90 space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Client-Side In-Memory Execution &amp; Automatic Memory Reclamation
            </h3>
            <p>
              Because MultiPDF Doc does not utilize backend file storage or intermediate server caches for core tools, core documents are processed locally instead of being uploaded to our servers. Your browser, extensions, shared-device settings, and downloaded copies still need appropriate protection.
            </p>
            <p>
              Closing or refreshing the tab releases application resources, but browser cleanup does not certify secure memory erasure. Downloaded files remain on your device. This release has no Cloud OCR service or document-upload endpoint.
            </p>
          </div>
        </div>

        {/* Interactive FAQ Accordion Style */}
        <div className="bubble-card p-8 sm:p-10 border border-slate-200/90 space-y-6">
          <h3 className="text-xl font-display font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-violet-600" />
            Frequently Asked Questions (FAQ)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm">
            {homeFaqs.map(({ question, answer }) => (
              <div key={question} className="space-y-2 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-slate-900">{question}</h4>
                <p className="text-slate-600 leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
