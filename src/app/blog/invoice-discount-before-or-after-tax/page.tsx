import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { invoiceDiscountGuide } from "@/content/task-guides";
export const metadata = articleMetadata(invoiceDiscountGuide, "invoice-discount-before-or-after-tax");
export default function Page() { return <ArticleGuide article={invoiceDiscountGuide} slug="invoice-discount-before-or-after-tax" />; }
