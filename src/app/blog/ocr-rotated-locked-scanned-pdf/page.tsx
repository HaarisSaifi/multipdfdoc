import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { rotatedOcrGuide } from "@/content/document-guides";
export const metadata = articleMetadata(rotatedOcrGuide, "ocr-rotated-locked-scanned-pdf");
export default function Page() { return <ArticleGuide article={rotatedOcrGuide} slug="ocr-rotated-locked-scanned-pdf" />; }
