import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { dueDateGuide } from "@/content/document-guides";
export const metadata = articleMetadata(dueDateGuide, "net-30-due-date-examples");
export default function Page() { return <ArticleGuide article={dueDateGuide} slug="net-30-due-date-examples" />; }
