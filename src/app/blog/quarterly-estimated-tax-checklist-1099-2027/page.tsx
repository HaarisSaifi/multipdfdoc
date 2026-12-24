import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { quarterlyTaxGuide } from "@/content/document-guides";
export const metadata = articleMetadata(quarterlyTaxGuide, "quarterly-estimated-tax-checklist-1099-2027");
export default function Page() { return <ArticleGuide article={quarterlyTaxGuide} slug="quarterly-estimated-tax-checklist-1099-2027" />; }
