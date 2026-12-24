export const dynamic = "force-static";

import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://multipdfdoc.com";
  // Verified stable release date for content freshness auditing
  const stableDate = new Date("2026-10-07T00:00:00.000Z");

  return [
    // 1. Homepage Launchpad
    {
      url: baseUrl,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // 2. High-Priority PDF Utilities
    {
      url: `${baseUrl}/pdf/compress`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pdf/merge`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pdf/to-text`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/invoice`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/receipt`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.85,
    },

    // 3. Core Document Tools
    {
      url: `${baseUrl}/pdf/split`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pdf/to-image`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pdf/from-image`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pdf/organize`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pdf/protect`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pdf/unlock`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pdf/page-numbers`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    { url: `${baseUrl}/pdf/college-application-binder`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/image/portal-resizer`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.85 },

    { url: `${baseUrl}/pdf/flatten`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/pdf/watermark`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/pdf/grayscale`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/pdf/sign`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/pdf/redact`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/calc/freelance-tax`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.9 },

    // 4. Academic & Long-Tail Calculators
    {
      url: `${baseUrl}/calc/final-grade`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calc/gpa`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calc/words-to-pages`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // 5. Editorial Blog Hub & Guides
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/compress-pdf-200kb-uscis-passport-guide`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/freelance-invoice-payment-terms-guide`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/weighted-vs-unweighted-gpa-college-admissions`,
      lastModified: new Date("2026-12-17T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/zero-knowledge-pdf-privacy-cloud-converter-risks`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.75,
    },

    { url: `${baseUrl}/blog/pdf-page-numbers-skip-cover`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/extract-text-mixed-scanned-pdf`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/pdf-compression-keep-text-selectable`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/signature-photo-resize-100kb-50kb-exam-portals`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.8 },

    { url: `${baseUrl}/blog/redact-pdf-black-box-not-enough`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/redact-bank-statement-rental-application`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/sign-pdf-without-uploading`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/sign-w9-pdf-irs-electronic-signature-rules`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/freelance-hourly-rate-1099-tax`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/increase-signature-photo-size-kb`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/invoice-discount-before-or-after-tax`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/watermark-aadhaar-passport-for-kyc-only`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/remove-pdf-metadata-author-location`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/flatten-fillable-pdf-lock-answers`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/compress-scanned-bank-statement-pdf`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/ocr-rotated-locked-scanned-pdf`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/extract-invoice-line-items-from-pdf`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/ds-160-us-visa-photo-600x600-240kb`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/nvc-4mb-limit-combine-documents`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/3-5-x-4-5-cm-photo-size-in-pixels`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/net-30-due-date-examples`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/quarterly-estimated-tax-checklist-1099-2027`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/business-expense-records-receipts-rules`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/combine-application-documents-pdf-under-2mb`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/what-do-i-need-on-my-final-exam`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/black-and-white-pdf-court-filing`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blog/password-protect-pdf-before-emailing`, lastModified: new Date("2026-12-24T00:00:00.000Z"), changeFrequency: "monthly", priority: 0.75 },

    // 6. E-E-A-T, Leadership & Author Entity
    {
      url: `${baseUrl}/author/haaris-saifi`,
      lastModified: new Date("2026-10-26T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${baseUrl}/images/author/haaris-saifi.jpg`],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/editorial-policy`,
      lastModified: stableDate,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: stableDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: stableDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: stableDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
