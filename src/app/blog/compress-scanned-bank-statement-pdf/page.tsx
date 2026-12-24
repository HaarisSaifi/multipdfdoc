import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { bankCompressionGuide } from "@/content/document-guides";
export const metadata = articleMetadata(bankCompressionGuide, "compress-scanned-bank-statement-pdf");
export default function Page() { return <ArticleGuide article={bankCompressionGuide} slug="compress-scanned-bank-statement-pdf" />; }
