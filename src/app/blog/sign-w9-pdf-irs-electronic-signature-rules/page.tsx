import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { w9Guide } from "@/content/task-guides";
export const metadata = articleMetadata(w9Guide, "sign-w9-pdf-irs-electronic-signature-rules");
export default function Page() { return <ArticleGuide article={w9Guide} slug="sign-w9-pdf-irs-electronic-signature-rules" />; }
