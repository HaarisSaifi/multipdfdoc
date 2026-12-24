import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { nvcGuide } from "@/content/document-guides";
export const metadata = articleMetadata(nvcGuide, "nvc-4mb-limit-combine-documents");
export default function Page() { return <ArticleGuide article={nvcGuide} slug="nvc-4mb-limit-combine-documents" />; }
