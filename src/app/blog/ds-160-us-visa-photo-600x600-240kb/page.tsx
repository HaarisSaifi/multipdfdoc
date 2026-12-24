import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { visaPhotoGuide } from "@/content/document-guides";
export const metadata = articleMetadata(visaPhotoGuide, "ds-160-us-visa-photo-600x600-240kb");
export default function Page() { return <ArticleGuide article={visaPhotoGuide} slug="ds-160-us-visa-photo-600x600-240kb" />; }
