import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { redactionGuide } from "@/content/task-guides";
export const metadata = articleMetadata(redactionGuide, "redact-pdf-black-box-not-enough");
export default function Page() { return <ArticleGuide article={redactionGuide} slug="redact-pdf-black-box-not-enough" />; }
