import type { Metadata } from "next";
import { HowToJsonLd } from "@/components/seo/JsonLd";
import { ToolBreadcrumb } from "@/components/seo/ToolBreadcrumb";
import { ValueWrapper } from "@/components/seo/ValueWrapper";
import { toolSources } from "@/content/tool-supplements";

const title = "Redact PDF Online Free: Black Out Text Permanently";
const description = "Black out SSNs, bank details and names in a PDF. Marked pages are rebuilt as images, so hidden text is removed, not just covered. Free, with no upload.";
const steps = [
  "Choose your PDF. It opens in this browser tab and is not sent to a server.",
  "Drag a box over each private detail. Check every page, because numbers often repeat.",
  "Turn on Flatten every page if the file may hold hidden text or came from someone else.",
  "Press Redact permanently. The marked pages are rebuilt as images and the result is checked for leftover text.",
  "Download the new copy, then try to select and search for the hidden words before you share it.",
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://multipdfdoc.com/pdf/redact" },
  openGraph: { title, description, url: "https://multipdfdoc.com/pdf/redact" },
};

export default function RedactLayout({ children }: { children: React.ReactNode }) {
  return <><ToolBreadcrumb name="Redact PDF" href="/pdf/redact" /><HowToJsonLd name="How to permanently redact a PDF" steps={steps} />{children}<div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10"><ValueWrapper
    sources={toolSources["pdf/redact"]}
    lastUpdated="December 24, 2026"
    title="How Permanent PDF Redaction Works"
    subtitle="What the tool removes, what it leaves alone, and how to check the result yourself."
    howToSteps={steps}
    sections={[
      {
        heading: "Covered is not the same as removed",
        content: `A PDF keeps text and shapes as separate objects. When you draw a black rectangle in an ordinary editor, the words stay in the file underneath. Anyone can select them, copy them, or delete the rectangle. United States courts warn filers about exactly this mistake.

This tool takes a different route. It draws the marked page as a picture, paints your boxes solid black on that picture, and builds a new page that contains only the picture. The original text, fonts and drawing instructions of that page are not copied into the new file. There is nothing under the box to uncover.`
      },
      {
        heading: "What happens to pages you did not mark",
        content: `Pages without a box keep their selectable text by default, so the rest of a long report stays searchable. Only the visible content of those pages is copied. Document properties, bookmarks, attached files, scripts and private application data are left behind.

There is one exception. Links, comments and form fields can point to other pages or hold values of their own, so a page that contains them is flattened as well. The tool lists those pages before you start. If you want no doubt at all, turn on "Flatten every page". That also removes invisible text, such as an old OCR layer, and hidden layers on pages you did not mark.`
      },
      {
        heading: "The built-in check, and the check only you can do",
        content: `After building the file, the tool opens it again and looks for text and interactive objects on every flattened page. If it finds any, it throws the file away and shows an error instead of a download link.

It cannot tell whether you marked everything. Account numbers repeat in headers and payment slips. Names appear in file names and in the text of an email printed at the end. A barcode or QR code can hold the same number you just covered. Read the whole document once more with a single question in mind: could a stranger work out the hidden detail from what is left?`
      },
      {
        heading: "What to cover",
        content: `Federal Rule of Civil Procedure 5.2 gives a practical minimum for US court filings: show only the last four digits of Social Security, taxpayer and financial account numbers, only the year of a birth date, and only the initials of a minor. Local rules can ask for more.

For everyday documents, also consider home addresses, phone numbers, signatures, medical details and customer numbers. For an Aadhaar card, UIDAI’s own masked version already hides the first eight digits, so downloading that is simpler than redacting a copy. Draw boxes a little larger than the text. A tight box can show the top of a tall letter or reveal how long a name is.`
      },
      {
        heading: "Trade-offs and limits",
        content: `Text on flattened pages can no longer be searched, copied or read by a screen reader. Links and form fields on those pages stop working, and any digital signature on the original will not carry over. Files can grow, because a picture of a page usually takes more space than its text. Pages are drawn at 200 DPI, which is clear on screen and in normal printing.

Up to 50 pages can be flattened in one go, to protect your device’s memory. Split longer files first. Password-protected PDFs have to be unlocked before you start. This tool is not certified for classified, medical or legal production work. If your organization has an approved redaction process, follow it.`
      },
    ]}
    formula={{
      title: "How the pixels are chosen",
      formula: "pixels = points ÷ 72 × 200",
      explanation: "A US Letter page is 612 × 792 points, so it is drawn at 1,700 × 2,200 pixels. Box edges are rounded outward to whole pixels, so a box never ends up smaller than the one you drew. Very large sheets are drawn at a lower resolution to stay within browser limits."
    }}
    tableTitle="What is left in the file after redaction"
    tableHeaders={["Content", "Marked page", "Unmarked page", "With Flatten every page"]}
    tableRows={[
      ["Selectable text", "Removed", "Kept", "Removed everywhere"],
      ["Links, comments, form fields", "Removed", "Page is flattened too", "Removed everywhere"],
      ["Hidden layers and OCR text", "Removed", "Kept", "Removed everywhere"],
      ["Author, title, attachments, bookmarks", "Removed", "Removed", "Removed"],
      ["Visible page content", "Kept as an image, boxes black", "Kept", "Kept as an image, boxes black"],
    ]}
    faqs={[
      { question: "Can someone remove the black boxes?", answer: "No. On a marked page the boxes are part of the picture, and the original text is not in the new file. There is no separate shape to delete." },
      { question: "Is my document uploaded?", answer: "No. The page is drawn, blacked out and saved in your browser. Your original file is not changed." },
      { question: "Why can I no longer select text on the page?", answer: "The page is now an image. That is what makes the redaction safe. Pages without boxes, links or form fields keep their text unless you choose Flatten every page." },
      { question: "Can I redact a scanned document?", answer: "Yes. The scan is redrawn with your boxes painted in, and any invisible OCR text on that page is removed at the same time." },
      { question: "Can I undo a redaction?", answer: "Not in the downloaded file. Keep your original in a private place in case you need it again." },
    ]}
  /></div></>;
}
