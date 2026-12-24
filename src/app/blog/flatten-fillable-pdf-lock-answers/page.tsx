import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { flattenGuide } from "@/content/document-guides";
export const metadata = articleMetadata(flattenGuide, "flatten-fillable-pdf-lock-answers");
export default function Page() { return <ArticleGuide article={flattenGuide} slug="flatten-fillable-pdf-lock-answers" />; }
