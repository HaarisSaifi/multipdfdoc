"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MasterShell } from "@/components/layout/MasterShell";
import { AdPlaceholder } from "@/components/ads/AdPlaceholder";
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  FileCheck,
  GraduationCap,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export default function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const articles = [
    {
      slug: "redact-pdf-black-box-not-enough",
      title: "How to Redact a PDF So Hidden Text Can’t Be Copied Back",
      description: "See why a black box leaves words behind, test any PDF in ten seconds, and remove the text for good.",
      category: "Security & Privacy",
      readTime: "5 min read",
      date: "December 24, 2026",
      badge: "REDACTION",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
      featuredTool: "Redact PDF",
      featuredToolHref: "/pdf/redact",
    },
    {
      slug: "redact-bank-statement-rental-application",
      title: "What to Black Out on a Bank Statement for a Landlord",
      description: "A line-by-line checklist of what a landlord needs to see and what you can hide.",
      category: "Security & Privacy",
      readTime: "5 min read",
      date: "December 24, 2026",
      badge: "RENTAL PAPERWORK",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
      featuredTool: "Redact PDF",
      featuredToolHref: "/pdf/redact",
    },
    {
      slug: "sign-pdf-without-uploading",
      title: "How to Sign a PDF Without Uploading It or Printing It",
      description: "Draw, type or photograph your signature, and learn when a simple e-signature is enough.",
      category: "PDF Workflows",
      readTime: "5 min read",
      date: "December 24, 2026",
      badge: "E-SIGNATURE",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
      featuredTool: "Sign PDF",
      featuredToolHref: "/pdf/sign",
    },
    {
      slug: "sign-w9-pdf-irs-electronic-signature-rules",
      title: "Sign a W-9 Electronically: New IRS Rules and Safe Steps",
      description: "What a client can accept since December 2026, and why a typed name alone may be rejected.",
      category: "Business & Finance",
      readTime: "5 min read",
      date: "December 24, 2026",
      badge: "2026 IRS UPDATE",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      featuredTool: "Sign PDF",
      featuredToolHref: "/pdf/sign",
    },
    {
      slug: "freelance-hourly-rate-1099-tax",
      title: "How to Set a Freelance Hourly Rate That Covers 1099 Tax",
      description: "Turn the pay you want into an hourly rate, with 2027 tax figures and a worked $60,000 example.",
      category: "Business & Finance",
      readTime: "5 min read",
      date: "December 24, 2026",
      badge: "PRICING & TAX",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      featuredTool: "Freelance Tax Calculator",
      featuredToolHref: "/calc/freelance-tax",
    },
    {
      slug: "increase-signature-photo-size-kb",
      title: "Increase Signature or Photo Size in KB for Exam Portals",
      description: "Fix a photo or signature that is under the minimum size, without padding or blurring it.",
      category: "Immigration & Legal",
      readTime: "5 min read",
      date: "December 24, 2026",
      badge: "EXAM PORTALS",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      featuredTool: "Photo & Signature Resizer",
      featuredToolHref: "/image/portal-resizer",
    },
    {
      slug: "invoice-discount-before-or-after-tax",
      title: "Invoice Discount Before or After Tax? Formula and Examples",
      description: "The right order for line totals, discounts and tax, with early-payment terms and rounding.",
      category: "Business & Finance",
      readTime: "5 min read",
      date: "December 24, 2026",
      badge: "INVOICING",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      featuredTool: "Invoice Generator",
      featuredToolHref: "/invoice",
    },
{
    "slug": "pdf-page-numbers-skip-cover",
    "title": "Add PDF Page Numbers Starting on Page 3",
    "description": "Skip the cover and contents, choose the first visible number, and verify a five-page practice file.",
    "category": "PDF Workflows",
    "readTime": "7 min read",
    "date": "October 11, 2026",
    "badge": "PDF WORKFLOW",
    "badgeColor": "bg-violet-50 text-violet-700 border-violet-200",
    "featuredTool": "Page Numbers",
    "featuredToolHref": "/pdf/page-numbers"
},
{
    "slug": "extract-text-mixed-scanned-pdf",
    "title": "Extract Text from Mixed Digital and Scanned PDFs",
    "description": "Recover image text hidden below native headings, choose full-page OCR, and review a public sample.",
    "category": "PDF Workflows",
    "readTime": "7 min read",
    "date": "October 11, 2026",
    "badge": "PDF WORKFLOW",
    "badgeColor": "bg-violet-50 text-violet-700 border-violet-200",
    "featuredTool": "PDF to Text",
    "featuredToolHref": "/pdf/to-text"
},
{
    "slug": "pdf-compression-keep-text-selectable",
    "title": "Compress a PDF and Keep Text Selectable (Lossless vs Raster)",
    "description": "Compare lossless and raster results, inspect a real text layer, and choose a readable size target.",
    "category": "PDF Workflows",
    "readTime": "7 min read",
    "date": "October 11, 2026",
    "badge": "PDF WORKFLOW",
    "badgeColor": "bg-violet-50 text-violet-700 border-violet-200",
    "featuredTool": "Compress PDF",
    "featuredToolHref": "/pdf/compress"
},
    {
      slug: "compress-pdf-200kb-uscis-passport-guide",
      title: "Compress PDF to 200KB or Portal Limits (USCIS & Passport Guide)",
      description:
        "Check actual portal limits, choose a realistic target, and verify readable evidence before submission.",
      category: "Immigration & Legal",
      readTime: "7 min read",
      date: "September 18, 2026",
      badge: "GOVERNMENT PORTALS",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      featuredTool: "Compress PDF",
      featuredToolHref: "/pdf/compress",
    },
    {
      slug: "freelance-invoice-payment-terms-guide",
      title: "Freelance Invoice Terms & 2026 1099-NEC Guide (Free PDF Maker)",
      description:
        "Learn how US and international freelancers structure Net 15/30 payment terms, handle IRS Form 1099 thresholds, and keep a clear billing record.",
      category: "Business & Finance",
      readTime: "7 min read",
      date: "September 16, 2026",
      badge: "TAX & INVOICING",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      featuredTool: "Invoice Generator",
      featuredToolHref: "/invoice",
    },
    {
      slug: "weighted-vs-unweighted-gpa-college-admissions",
      title: "Preliminary GPA vs. Cumulative & Weighted GPA (Free Calculator)",
      description:
        "Discover how colleges use your 6th and 7th semester GPAs, whether conditional offers get rescinded, and calculate your exact GPA for free.",
      category: "Academics",
      readTime: "7 min read",
      date: "September 14, 2026",
      badge: "COLLEGE ADMISSIONS",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      featuredTool: "GPA Converter",
      featuredToolHref: "/calc/gpa",
    },
    {
      slug: "zero-knowledge-pdf-privacy-cloud-converter-risks",
      title: "Local PDF Tools vs Cloud Uploads: Check Where Files Go",
      description:
        "Check whether a PDF site uploads your file, what stays on your device, and what a local tool cannot protect.",
      category: "Security & Privacy",
      readTime: "7 min read",
      date: "September 12, 2026",
      badge: "DATA PRIVACY",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
      featuredTool: "Private PDF Merger",
      featuredToolHref: "/pdf/merge",
    },
    {
      slug: "signature-photo-resize-100kb-50kb-exam-portals",
      title: "Resize Signature & Photo to 100KB, 80KB or 50KB (Exam Portals)",
      description:
        "Complete procedural guide to resizing handwritten signatures and passport photos under 100KB, 50KB, or 20KB without quality loss or portal upload rejections.",
      category: "Immigration & Legal",
      readTime: "6 min read",
      date: "November 13, 2026",
      badge: "GOVERNMENT PORTALS",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      featuredTool: "Photo & Signature Resizer",
      featuredToolHref: "/image/portal-resizer",
    },
  ];

  const categories = [
    { id: "all", label: "All Articles" },
    { id: "PDF Workflows", label: "PDF Workflows" },
    { id: "Immigration & Legal", label: "Immigration & Legal" },
    { id: "Business & Finance", label: "Business & Finance" },
    { id: "Academics", label: "Academics" },
    { id: "Security & Privacy", label: "Security & Privacy" },
  ];

  const filteredArticles =
    selectedCategory === "all"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <MasterShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header Banner */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 border border-violet-100 shadow-clay-badge mb-4">
            <BookOpen className="w-4 h-4 text-violet-600" />
            <span className="text-xs font-semibold text-violet-800 tracking-wide uppercase">
              MultiPDF Doc Research &amp; Guides
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Practical PDF &amp;{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Document Guides
            </span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Step-by-step help for signing, redacting, compressing and numbering PDFs, plus freelance billing, exam uploads and GPA.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 border ${
                selectedCategory === cat.id
                  ? "bg-slate-900 text-white border-slate-900 shadow-clay-card"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="bubble-card bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-clay-card flex flex-col justify-between hover:border-violet-200 transition-all group"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border whitespace-nowrap ${article.badgeColor}`}
                  >
                    {article.badge}
                  </span>
                  <span className="text-xs text-slate-600 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-violet-600 transition-colors leading-snug mb-2.5">
                  <Link href={`/blog/${article.slug}`}>
                    {article.title}
                  </Link>
                </h2>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                  {article.description}
                </p>
              </div>

              {/* Bottom Footer & Tool CTA */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-slate-600" />
                  <span>{article.date}</span>
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 hover:text-violet-800 transition"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Ad Placeholder */}
        <div className="my-10">
          <AdPlaceholder slot="blog-index-bottom" format="rectangle" />
        </div>
      </div>
    </MasterShell>
  );
}
