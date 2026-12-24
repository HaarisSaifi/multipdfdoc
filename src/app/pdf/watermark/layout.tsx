import type { Metadata } from "next";
import { HowToJsonLd } from "@/components/seo/JsonLd";
import { ToolBreadcrumb } from "@/components/seo/ToolBreadcrumb";
import { ValueWrapper } from "@/components/seo/ValueWrapper";
import { toolSources } from "@/content/tool-supplements";

const title = "Add Watermark to PDF Free: Confidential, Draft or KYC";
const description = "Stamp FOR KYC ONLY, CONFIDENTIAL, DRAFT or your own text across a PDF or ID photo. Adjust size, color and strength. Free, with nothing uploaded.";
const steps = [
  "Choose a PDF, or a JPG, PNG or WebP photo. A photo becomes a one-page PDF.",
  "Pick a preset or type your own text. Add the recipient and date for an ID copy.",
  "Set the color, strength and size while you watch the preview.",
  "Choose whether to repeat the text and whether to merge it into the page.",
  "Create the PDF, download it and check that the page is still readable.",
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://multipdfdoc.com/pdf/watermark" },
  openGraph: { title, description, url: "https://multipdfdoc.com/pdf/watermark" },
};

export default function WatermarkLayout({ children }: { children: React.ReactNode }) {
  return <><ToolBreadcrumb name="Add watermark to PDF" href="/pdf/watermark" /><HowToJsonLd name="How to add a watermark to a PDF" steps={steps} />{children}<div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10"><ValueWrapper
    sources={toolSources["pdf/watermark"]}
    lastUpdated="December 24, 2026"
    title="How to Watermark a PDF So It Does Its Job"
    subtitle="Choosing the words, the strength and the right method for contracts and ID copies."
    howToSteps={steps}
    sections={[
      {
        heading: "Two jobs for a watermark",
        content: `A watermark can describe a document or limit its use. "DRAFT" tells readers not to rely on a version. "CONFIDENTIAL" reminds them to be careful with it. Those labels should be easy to notice and easy to read around.

On a copy of an ID, the job is different. "For KYC with ABC Bank only, 24 Dec 2026" ties the copy to one purpose. If the same scan turns up somewhere else, the text shows that it does not belong there. For that job, the words should cross the photo and the number, and be hard to crop away.`,
      },
      {
        heading: "Layer or merged: which one to choose",
        content: `By default, the watermark is added as a transparent layer on top of each page. The text underneath stays selectable, and the file stays small. That suits drafts and internal papers. Someone with a PDF editor can select the layer and delete it.

Tick "Merge the watermark into the page" for ID copies. Each page is then drawn as one picture that includes the watermark, so there is no separate layer to delete. The price is that text on the page can no longer be selected or searched, and the file may grow. No visible watermark is impossible to edit out, but a merged and repeated one takes real effort.`,
      },
      {
        heading: "Getting the look right",
        content: `Start with a strength of about 25 percent. On a page full of text, go lower. On a photo of a plastic card, go a little higher. Red stands out on black text, grey looks calmer on a contract, and blue can be confused with pen marks.

Turn on repeat for anything you hand to strangers. A single line in the middle looks tidier on a draft. If your text is long, lower the size so that whole phrases fit on the page. Look at the preview at the size your reader will see. If you have to search for the date of birth, so will they.`,
      },
      {
        heading: "Languages and special characters",
        content: `The text is drawn with the fonts on your device, so you can write in Hindi, Arabic, Chinese or any other script that your device can display. What you see in the preview is what goes into the PDF.

Because the watermark is drawn as a picture, it does not appear when someone searches the PDF for that word. Screen readers will not announce it either. If the status of a document matters for accessibility, write "Draft" in the document title or header as well.`,
      },
      {
        heading: "Sharing ID copies with care",
        content: `A watermark is one step, not the whole answer. Share the smallest amount of information that the task needs. UIDAI offers a masked Aadhaar that shows only the last four digits. The redaction tool can cover a number that an office does not need to see.

We know of no official rule that sets the wording of a watermark on an ID copy, so treat it as your own precaution. Some offices refuse marked copies. If that happens, offer a lighter mark, or show the original in person. Make a new copy for each recipient, so you know where each one came from.`,
      },
    ]}
    formula={{ title: "How the size is worked out", formula: "letter height = shorter side of the page × size ÷ 100", explanation: "The preview and the download use the same proportions, so they match on any page size. The text follows the page diagonal: angle = arctan(height ÷ width). A single line is made smaller if it would run past 80% of the diagonal." }}
    tableTitle="Suggested settings"
    tableHeaders={["Use", "Text", "Strength", "Repeat", "Merge into page"]}
    tableRows={[
      ["ID copy for KYC", "Purpose, company and date", "20–30%", "Yes", "Yes"],
      ["Contract draft", "DRAFT", "15–25%", "No", "No"],
      ["Internal report", "CONFIDENTIAL", "10–20%", "No", "No"],
      ["Photo proof for a client", "Your business name", "25–40%", "Yes", "Yes"],
      ["Exam or course notes", "Name of the student", "10–15%", "Yes", "Optional"],
    ]}
    faqs={[
      { question: "Can I add a watermark to a JPG of my ID?", answer: "Yes. Choose the photo and the tool turns it into a one-page PDF with the watermark. Front and back can be combined first with the images to PDF tool." },
      { question: "Can someone remove the watermark?", answer: "A separate layer can be deleted in a PDF editor. A merged watermark is part of the picture, which makes it much harder to remove cleanly, though not impossible." },
      { question: "Does the watermark go on every page?", answer: "Yes. It is added to all pages. To mark only some pages, split the PDF first and merge it again afterwards." },
      { question: "Can I use my logo as a watermark?", answer: "Not in this version. The tool adds text only." },
      { question: "Is my document uploaded?", answer: "No. The watermark is added in your browser, and your file stays on your device." },
    ]}
  /></div></>;
}
