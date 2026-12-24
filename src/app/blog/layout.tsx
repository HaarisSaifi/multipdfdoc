import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "PDF Guides: Sign, Redact, Compress and Invoice | MultiPDF Doc" },
  description: "Practical guides to sign, redact, compress and number PDFs without uploading them, plus freelance tax, invoice and exam photo help with worked examples.",
  alternates: {
    canonical: "https://multipdfdoc.com/blog",
  },
  openGraph: {
    title: "PDF Guides: Sign, Redact, Compress and Invoice | MultiPDF Doc",
    description: "Practical guides to sign, redact, compress and number PDFs without uploading them, plus freelance tax, invoice and exam photo help.",
    url: "https://multipdfdoc.com/blog",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
