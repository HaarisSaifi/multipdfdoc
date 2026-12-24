import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { metadataGuide } from "@/content/document-guides";
export const metadata = articleMetadata(metadataGuide, "remove-pdf-metadata-author-location");
export default function Page() { return <ArticleGuide article={metadataGuide} slug="remove-pdf-metadata-author-location" />; }
