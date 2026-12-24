import type { Metadata } from "next";
import { HowToJsonLd } from "@/components/seo/JsonLd";
import { ToolBreadcrumb } from "@/components/seo/ToolBreadcrumb";
import { ValueWrapper } from "@/components/seo/ValueWrapper";
import { toolSources } from "@/content/tool-supplements";

const title = "Flatten PDF & Remove Metadata Free (No Upload)";
const description = "Lock PDF form answers and comments into the page, and remove the author, dates, photo location and other hidden data. Free, with nothing uploaded.";
const steps = [
  "Choose your PDF. The tool lists its form fields, comments and hidden data before it changes anything.",
  "Keep Flatten forms and comments ticked to lock answers into the page.",
  "Keep Remove hidden data ticked to clear the author, dates, photo data, attachments and scripts.",
  "Press Clean this PDF. The result is read back and checked.",
  "Download the clean copy and keep your editable original.",
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://multipdfdoc.com/pdf/flatten" },
  openGraph: { title, description, url: "https://multipdfdoc.com/pdf/flatten" },
};

export default function FlattenLayout({ children }: { children: React.ReactNode }) {
  return <><ToolBreadcrumb name="Flatten PDF & remove metadata" href="/pdf/flatten" /><HowToJsonLd name="How to flatten a PDF and remove its metadata" steps={steps} />{children}<div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10"><ValueWrapper
    sources={toolSources["pdf/flatten"]}
    lastUpdated="December 24, 2026"
    title="What Flattening and Metadata Removal Change"
    subtitle="How the tool cleans a PDF, what it leaves alone and how to check the result."
    howToSteps={steps}
    sections={[
      {
        heading: "Two problems, one file",
        content: `A PDF can carry more than you see. Form answers sit in boxes that anyone can click and change. Comments hold the name of the person who wrote them. The file itself remembers its author, the program that made it and the minute it was last edited.

This tool deals with both sides. Flattening draws the answers and visible comments onto the page and removes the boxes. Metadata removal clears the information stored behind the page. You can do either one alone. The text on the page stays as text, so you can still search it, copy it and have it read aloud.`,
      },
      {
        heading: "What flattening does to forms and comments",
        content: `Every form field that has a visible answer becomes part of the page. So do highlights, stamps and typed notes that you can see. Web links and links to other pages keep working.

A closed sticky note is different. Only its small icon is visible, so the text inside is removed. If a reviewer left important remarks there, save them first. Flattening cannot be undone, so keep the fillable version under another name. If your PDF has a certificate-based digital signature, any change makes it show as invalid, and the tool warns you about that.`,
      },
      {
        heading: "Which hidden data is removed",
        content: `The tool clears the document properties: author, title, subject, keywords, program names and dates. It also removes XMP blocks, which often hold a second copy of the same details, and private data that some editors add for their own use.

Photos inside a PDF can keep their camera data, including the time and sometimes the GPS position. The tool strips it from JPEG photos without compressing them again, so the picture does not lose quality. Attached files and scripts are removed too. If you need an attachment, save it from the original before you clean the file.`,
      },
      {
        heading: "Why the file is rewritten at the end",
        content: `Deleting a reference to some data does not always delete the data. Many PDF programs add changes to the end of the file and leave the old version inside. After cleaning, this tool rewrites the whole file with qpdf, which copies only the parts that are still in use.

It then opens the result and looks again for fields, comments and each type of hidden data on its list. If anything is left, you see an error and no download. You can repeat the check yourself: open the clean copy and look at the document properties in your PDF reader.`,
      },
      {
        heading: "What it does not do",
        content: `It does not hide anything you can see. A name in a footer, a reference number on a scan or a face in a photo stays where it is. Use the redaction tool for those. It does not turn the page into an image, so someone with a PDF editor could still alter the text. Add a password or a certificate-based signature if that matters.

Metadata in unusual places, for example inside rare image formats, may be missed. If your safety depends on staying anonymous, ask a specialist. And keep the untouched original if the file could be evidence in a dispute, because dates and authors may matter later.`,
      },
    ]}
    formula={{ title: "What the clean file contains", formula: "clean PDF = page content + links + fonts and images still in use", explanation: "Everything else that the tool knows how to find is dropped: form fields, comments, properties, XMP, JPEG photo metadata, attachments and scripts. Photos are not compressed again." }}
    tableTitle="What changes in your PDF"
    tableHeaders={["Content", "Flatten only", "Remove hidden data only", "Both"]}
    tableRows={[
      ["Form answers", "Part of the page", "Still editable", "Part of the page"],
      ["Visible comments", "Part of the page", "Kept, author name removed", "Part of the page"],
      ["Author, title and dates", "Kept", "Removed", "Removed"],
      ["GPS data in JPEG photos", "Kept", "Removed", "Removed"],
      ["Attachments and scripts", "Kept", "Removed", "Removed"],
      ["Selectable text and links", "Kept", "Kept", "Kept"],
    ]}
    faqs={[
      { question: "Is flattening a PDF the same as compressing it?", answer: "No. Flattening removes form fields and comments as separate objects. Use the compressor if you need a smaller file." },
      { question: "Can the form be filled in again after flattening?", answer: "No. The fields are gone from the new copy. Keep the original if you may need to change an answer." },
      { question: "Will the PDF still be searchable?", answer: "Yes. The page is not turned into an image, so existing text stays selectable and searchable." },
      { question: "Does it remove the text I can see?", answer: "No. It removes hidden data only. Use the redaction tool to remove visible names or numbers." },
      { question: "Is my file uploaded?", answer: "No. The PDF is read, cleaned and checked in your browser." },
    ]}
  /></div></>;
}
