import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { emailPasswordGuide } from "@/content/document-guides";
export const metadata = articleMetadata(emailPasswordGuide, "password-protect-pdf-before-emailing");
export default function Page() { return <ArticleGuide article={emailPasswordGuide} slug="password-protect-pdf-before-emailing" />; }
