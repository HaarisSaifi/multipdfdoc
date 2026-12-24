import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { increaseKbGuide } from "@/content/task-guides";
export const metadata = articleMetadata(increaseKbGuide, "increase-signature-photo-size-kb");
export default function Page() { return <ArticleGuide article={increaseKbGuide} slug="increase-signature-photo-size-kb" />; }
