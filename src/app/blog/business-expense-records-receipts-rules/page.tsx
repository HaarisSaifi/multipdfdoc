import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { expenseRecordsGuide } from "@/content/document-guides";
export const metadata = articleMetadata(expenseRecordsGuide, "business-expense-records-receipts-rules");
export default function Page() { return <ArticleGuide article={expenseRecordsGuide} slug="business-expense-records-receipts-rules" />; }
