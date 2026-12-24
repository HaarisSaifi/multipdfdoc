import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial, Testing & Corrections Policy",
  description:
    "How MultiPDF Doc researches its guides, tests its tools, cites primary sources, uses AI assistance and corrects mistakes that readers report.",
  alternates: {
    canonical: "https://multipdfdoc.com/editorial-policy",
  },
  openGraph: {
    title: "Editorial, Testing & Corrections Policy | MultiPDF Doc",
    description:
      "Standards for software testing, factual verification, primary source citations, and user-reported corrections.",
    url: "https://multipdfdoc.com/editorial-policy",
  },
};

export default function EditorialPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
