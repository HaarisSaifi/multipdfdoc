import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { courtScanGuide } from "@/content/document-guides";
export const metadata = articleMetadata(courtScanGuide, "black-and-white-pdf-court-filing");
export default function Page() { return <ArticleGuide article={courtScanGuide} slug="black-and-white-pdf-court-filing" />; }
