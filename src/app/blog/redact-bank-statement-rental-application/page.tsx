import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { bankStatementGuide } from "@/content/task-guides";
export const metadata = articleMetadata(bankStatementGuide, "redact-bank-statement-rental-application");
export default function Page() { return <ArticleGuide article={bankStatementGuide} slug="redact-bank-statement-rental-application" />; }
