import { ArticleGuide, articleMetadata } from "@/components/seo/ArticleGuide";
import { kycWatermarkGuide } from "@/content/document-guides";
export const metadata = articleMetadata(kycWatermarkGuide, "watermark-aadhaar-passport-for-kyc-only");
export default function Page() { return <ArticleGuide article={kycWatermarkGuide} slug="watermark-aadhaar-passport-for-kyc-only" />; }
