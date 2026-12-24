import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { finalExamGuide } from "@/content/document-guides";
export const metadata = articleMetadata(finalExamGuide, "what-do-i-need-on-my-final-exam");
export default function Page() { return <ArticleGuide article={finalExamGuide} slug="what-do-i-need-on-my-final-exam" />; }
