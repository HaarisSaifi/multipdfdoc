import React from "react";
import { AnalyticsConsent } from "@/components/privacy/AnalyticsConsent";
import { ShieldCheck, FileText, UserCheck, Mail, Lock, CheckCircle2, BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white font-display font-black text-sm shadow-clay-pill">
                <FileText className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-lg text-slate-900 tracking-tight">
                MultiPDF <span className="text-violet-600">Doc</span>
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed text-xs">
              The privacy-first document and utility suite engineered for businesses, freelancers, and students. Core tools process documents locally. PDF and scanned-text OCR tools run in your browser without document uploads.
            </p>
            <div className="text-[11px] text-slate-500 flex items-center gap-2 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Engineered for client-side privacy with local in-browser document processing.</span>
            </div>
            <div className="pt-2">
              <a
                href="https://www.saashub.com/multipdf-doc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 font-semibold hover:border-violet-300 hover:text-violet-700 transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Listed on SaaSHub
              </a>
            </div>
          </div>

          {/* Quick PDF & Document Tools */}
          <div>
            <h2 className="font-display font-bold text-sm text-slate-900 mb-3 tracking-wide">
              Document &amp; Utility Suite
            </h2>
            <ul className="space-y-2 text-slate-600">
              <li>
                <a href="/pdf/merge" className="hover:text-violet-600 transition-colors">
                  Merge PDF Files
                </a>
              </li>
              <li>
                <a href="/pdf/compress" className="hover:text-violet-600 transition-colors">
                  Compress to 200KB / 100KB
                </a>
              </li>
              <li>
                <a href="/pdf/sign" className="hover:text-violet-600 transition-colors">
                  Sign PDF Without Uploading
                </a>
              </li>
              <li>
                <a href="/pdf/redact" className="hover:text-violet-600 transition-colors">
                  Redact PDF Permanently
                </a>
              </li>
              <li>
                <a href="/pdf/flatten" className="hover:text-violet-600 transition-colors">
                  Flatten PDF &amp; Remove Metadata
                </a>
              </li>
              <li>
                <a href="/pdf/watermark" className="hover:text-violet-600 transition-colors">
                  Watermark PDF or ID Copy
                </a>
              </li>
              <li>
                <a href="/pdf/grayscale" className="hover:text-violet-600 transition-colors">
                  PDF to Black and White
                </a>
              </li>
              <li>
                <a href="/calc/freelance-tax" className="hover:text-violet-600 transition-colors">
                  Freelance Rate &amp; 1099 Tax
                </a>
              </li>
              <li>
                <a href="/invoice" className="hover:text-violet-600 transition-colors font-medium text-violet-700">
                  Free PDF Invoice Generator
                </a>
              </li>
              <li>
                <a href="/receipt" className="hover:text-violet-600 transition-colors font-medium text-emerald-700">
                  Expense Voucher &amp; Log
                </a>
              </li>
              <li>
                <a href="/pdf/to-text" className="hover:text-violet-600 transition-colors font-medium text-amber-700">
                  Dual-Engine OCR to Text
                </a>
              </li>
              <li>
                <a href="/calc/final-grade" className="hover:text-violet-600 transition-colors">
                  Final Exam Grade Calculator
                </a>
              </li>
              <li>
                <a href="/calc/gpa" className="hover:text-violet-600 transition-colors">
                  Weighted GPA Converter
                </a>
              </li>
              <li>
                <a href="/pdf/college-application-binder" className="hover:text-violet-600 transition-colors">
                  Application PDF Binder
                </a>
              </li>
              <li>
                <a href="/image/portal-resizer" className="hover:text-violet-600 transition-colors">
                  Photo &amp; Signature Resizer
                </a>
              </li>
            </ul>
          </div>

          {/* Editorial & Research Pillar Guides */}
          <div>
            <h2 className="font-display font-bold text-sm text-slate-900 mb-3 tracking-wide flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-violet-600" />
              <span>Practical Guides</span>
            </h2>
            <ul className="space-y-2 text-slate-600">
              <li>
                <a href="/blog" className="hover:text-violet-600 transition-colors font-semibold text-violet-700">
                  All Guides &amp; Articles
                </a>
              </li>
              <li>
                <a href="/blog/compress-pdf-200kb-uscis-passport-guide" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Government PDF Upload Guide
                </a>
              </li>
              <li>
                <a href="/blog/freelance-invoice-payment-terms-guide" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Freelance Invoice Rules
                </a>
              </li>
              <li>
                <a href="/blog/weighted-vs-unweighted-gpa-college-admissions" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Preliminary GPA Meaning
                </a>
              </li>
              <li>
                <a href="/blog/zero-knowledge-pdf-privacy-cloud-converter-risks" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Zero-Knowledge PDF Privacy
                </a>
              </li>
              <li>
                <a href="/blog/signature-photo-resize-100kb-50kb-exam-portals" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Resize Signature &amp; Photo (100KB / 50KB)
                </a>
              </li>
              <li>
                <a href="/blog/pdf-page-numbers-skip-cover" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Skip Cover PDF Page Numbers
                </a>
              </li>
              <li>
                <a href="/blog/pdf-compression-keep-text-selectable" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Compress PDF Keep Selectable Text
                </a>
              </li>
              <li>
                <a href="/blog/extract-text-mixed-scanned-pdf" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Extract Text from Mixed PDFs
                </a>
              </li>
              <li>
                <a href="/blog/redact-pdf-black-box-not-enough" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Redact a PDF Properly
                </a>
              </li>
              <li>
                <a href="/blog/redact-bank-statement-rental-application" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Redact a Bank Statement
                </a>
              </li>
              <li>
                <a href="/blog/sign-pdf-without-uploading" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Sign a PDF Privately
                </a>
              </li>
              <li>
                <a href="/blog/sign-w9-pdf-irs-electronic-signature-rules" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Sign a W-9 Electronically
                </a>
              </li>
              <li>
                <a href="/blog/freelance-hourly-rate-1099-tax" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Set a Freelance Hourly Rate
                </a>
              </li>
              <li>
                <a href="/blog/increase-signature-photo-size-kb" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Increase Photo or Signature KB
                </a>
              </li>
              <li>
                <a href="/blog/invoice-discount-before-or-after-tax" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Invoice Discount and Tax Order
                </a>
              </li>
              <li>
                <a href="/blog/watermark-aadhaar-passport-for-kyc-only" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Watermark an ID Copy
                </a>
              </li>
              <li>
                <a href="/blog/remove-pdf-metadata-author-location" className="hover:text-violet-600 transition-colors line-clamp-1">
                  Remove PDF Metadata
                </a>
              </li>
              <li>
                <a href="/blog/ds-160-us-visa-photo-600x600-240kb" className="hover:text-violet-600 transition-colors line-clamp-1">
                  DS-160 Photo Rules
                </a>
              </li>
              <li>
                <a href="/blog/nvc-4mb-limit-combine-documents" className="hover:text-violet-600 transition-colors line-clamp-1">
                  NVC 4 MB Upload Guide
                </a>
              </li>
              <li>
                <a href="/blog/quarterly-estimated-tax-checklist-1099-2027" className="hover:text-violet-600 transition-colors line-clamp-1">
                  2027 Quarterly Tax Dates
                </a>
              </li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div>
            <h2 className="font-display font-bold text-sm text-slate-900 mb-3 tracking-wide">
              Security &amp; Legal
            </h2>
            <ul className="space-y-2.5 text-slate-600">
              <li>
                <a href="/privacy-policy" className="hover:text-violet-600 transition-colors flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" /> Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-violet-600 transition-colors flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-sky-600" /> Terms of Service
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-violet-600 transition-colors flex items-center gap-2">
                  <UserCheck className="w-3.5 h-3.5 text-amber-600" /> About &amp; Mission
                </a>
              </li>
              <li>
                <a href="/author/haaris-saifi" className="hover:text-violet-600 transition-colors flex items-center gap-2">
                  <UserCheck className="w-3.5 h-3.5 text-violet-600" /> Founder: Haaris Saifi
                </a>
              </li>
              <li>
                <a href="/editorial-policy" className="hover:text-violet-600 transition-colors flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" /> Editorial &amp; Testing Policy
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-violet-600 transition-colors flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-rose-600" /> Contact &amp; Support
                </a>
              </li>
              <li className="pt-2 border-t border-slate-100 flex items-center gap-2.5 text-[11px]">
                <a
                  href="https://sourceforge.net/projects/multipdfdoc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-600 transition-colors font-medium text-slate-500"
                  title="SourceForge Project"
                >
                  SourceForge
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href="https://www.openhub.net/p/multipdfdoc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-600 transition-colors font-medium text-slate-500"
                  title="Black Duck Open Hub"
                >
                  Open Hub
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href="https://github.com/HaarisSaifi/multipdfdoc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 transition-colors font-medium text-slate-500"
                  title="GitHub Repository"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <AnalyticsConsent measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} MultiPDF Doc. Architected by <a href="/author/haaris-saifi" className="hover:text-violet-700 underline font-medium text-slate-600">Haaris Saifi</a>. Core document tools run locally in your browser.</p>
          <p className="flex items-center gap-1.5 font-medium text-slate-700">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Free Core Tools • No Account Required</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
