import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { invoiceExtractionGuide } from "@/content/document-guides";
export const metadata = articleMetadata(invoiceExtractionGuide, "extract-invoice-line-items-from-pdf");
export default function Page() { return <ArticleGuide article={invoiceExtractionGuide} slug="extract-invoice-line-items-from-pdf" />; }
