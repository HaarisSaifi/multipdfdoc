import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { signGuide } from "@/content/task-guides";
export const metadata = articleMetadata(signGuide, "sign-pdf-without-uploading");
export default function Page() { return <ArticleGuide article={signGuide} slug="sign-pdf-without-uploading" />; }
