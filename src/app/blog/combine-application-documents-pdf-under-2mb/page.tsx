import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { applicationPacketGuide } from "@/content/document-guides";
export const metadata = articleMetadata(applicationPacketGuide, "combine-application-documents-pdf-under-2mb");
export default function Page() { return <ArticleGuide article={applicationPacketGuide} slug="combine-application-documents-pdf-under-2mb" />; }
