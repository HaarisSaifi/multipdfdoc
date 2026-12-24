import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { hourlyRateGuide } from "@/content/task-guides";
export const metadata = articleMetadata(hourlyRateGuide, "freelance-hourly-rate-1099-tax");
export default function Page() { return <ArticleGuide article={hourlyRateGuide} slug="freelance-hourly-rate-1099-tax" />; }
