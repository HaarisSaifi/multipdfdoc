import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { photoPixelsGuide } from "@/content/document-guides";
export const metadata = articleMetadata(photoPixelsGuide, "3-5-x-4-5-cm-photo-size-in-pixels");
export default function Page() { return <ArticleGuide article={photoPixelsGuide} slug="3-5-x-4-5-cm-photo-size-in-pixels" />; }
