import type { Metadata } from "next";
import { HowToJsonLd } from "@/components/seo/JsonLd";
import { ToolBreadcrumb } from "@/components/seo/ToolBreadcrumb";
import { ValueWrapper } from "@/components/seo/ValueWrapper";
import { toolSources } from "@/content/tool-supplements";

const title = "Sign PDF Online Free Without Uploading (No Account)";
const description = "Sign a PDF in your browser. Draw, type or upload your signature, place it on any page, add the date and download. Free, no account, no watermark, no upload.";
const steps = [
  "Choose your PDF. It opens in this browser tab and is not sent to a server.",
  "Draw your signature, type your name, or upload a photo of your signature on white paper.",
  "Go to the page you need to sign and press Add signature.",
  "Drag the signature onto the line and resize it with the corner handle. Add the date if the form needs one.",
  "Press Create signed PDF, download the file and open it to check the position.",
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://multipdfdoc.com/pdf/sign" },
  openGraph: { title, description, url: "https://multipdfdoc.com/pdf/sign" },
};

export default function SignLayout({ children }: { children: React.ReactNode }) {
  return <><ToolBreadcrumb name="Sign PDF" href="/pdf/sign" /><HowToJsonLd name="How to sign a PDF without uploading it" steps={steps} />{children}<div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10"><ValueWrapper
    sources={toolSources["pdf/sign"]}
    lastUpdated="December 24, 2026"
    title="How to Sign a PDF, and What the Signature Proves"
    subtitle="Steps, legal background and limits of a signature placed on a PDF page."
    howToSteps={steps}
    sections={[
      {
        heading: "What this tool adds to your PDF",
        content: `The tool places a picture of your signature on the page, at the position and size you choose. The rest of the page is left as it was, so text stays selectable and the file stays close to its original size. You can add as many items as you like: initials on each page, a full signature at the end and a date beside it.

Everything happens in the browser tab. The PDF is read into memory, the signature is added, and a new file is created for you to download. Your original is never changed. If you close the tab before downloading, the signed copy is gone and you start again from the original.`
      },
      {
        heading: "Draw, type or upload: which one to choose",
        content: `Draw is the quickest on a phone or tablet, because you can sign with a finger or stylus. With a mouse, write larger than you normally would and use slow strokes. The empty space around the drawing is cut away for you.

Type turns your name into a script-style signature. It is easy to read and works well with a keyboard or a screen reader. The exact lettering depends on the fonts installed on your device.

Upload suits you if you want your real pen signature. Sign with a dark pen on white paper, photograph it in daylight and choose the file. "Remove the white paper background" makes the paper transparent, so the line on the form shows through behind your ink. If thin strokes vanish, use a thicker pen or turn that option off.`
      },
      {
        heading: "Is this signature legally valid?",
        content: `United States law defines an electronic signature as a sound, symbol or process attached to a record and adopted by a person with the intent to sign it. Under the ESIGN Act, a contract cannot be denied legal effect solely because it was signed electronically. A drawn or typed signature on a PDF can meet that definition.

Some documents are excluded from that general rule, including wills, many family law papers, court documents and certain notices such as eviction or utility shut-off. Other countries have their own laws. The person receiving the document may also set a stricter rule, for example ink only. This is general information, not legal advice, so ask before you sign something important.`
      },
      {
        heading: "What it does not prove",
        content: `A signature picture does not show who placed it there, and it does not lock the document. If you need that, use one of these instead. An e-sign service records email addresses, times and actions, which helps when several people sign. A certificate-based digital signature ties the file to a certificate and shows whether anything changed after signing.

If your PDF already has a certificate-based signature, the tool shows a warning. Adding anything to that file will make the earlier signature show as invalid, even though your change was harmless. Ask the sender how they want you to countersign.`
      },
      {
        heading: "Fixing common problems",
        content: `If the PDF does not open, it may need a password. Use the Unlock PDF tool first, if you are allowed to. Some files open for viewing but restrict editing, and those also have to be unlocked or exported again before you can sign them.

If the signature is in the wrong place, drag it, or select it and use the arrow keys for small moves. Hold Shift with the arrow keys to resize it. Rotated and landscape pages are handled, so the signature appears upright as you see it on screen. After downloading, open the file in the reader your recipient is likely to use. If the form had fillable fields, fill them in and save before you sign, because this tool adds a signature and date but does not edit form fields.`
      },
    ]}
    formula={{
      title: "How the signature keeps its shape and position",
      formula: "height on page = width on page × (image height ÷ image width)",
      explanation: "Positions are stored as a share of the page, not as screen pixels, so the signature lands in the same place on any screen size. PDF pages are measured from the bottom-left corner in points (72 per inch), and page rotation is taken into account when the position is converted."
    }}
    tableTitle="Which kind of signature do you need?"
    tableHeaders={["Need", "This tool", "E-sign service", "Certificate signature"]}
    tableRows={[
      ["Visible signature on the page", "Yes", "Yes", "Optional"],
      ["Works without uploading the file", "Yes", "Usually no", "Yes, in desktop software"],
      ["Activity log with times and emails", "No", "Yes", "Partly"],
      ["Shows later changes to the file", "No", "Often", "Yes"],
      ["Account needed", "No", "Usually", "Certificate needed"],
    ]}
    faqs={[
      { question: "Is my PDF uploaded when I sign it here?", answer: "No. The PDF and your signature are processed in your browser. The website loads its own code from the network, but it has no feature that receives your document." },
      { question: "Can I sign more than one page?", answer: "Yes. Move to each page with the Next and Previous buttons and press Add signature on every page that needs one." },
      { question: "Can several people sign the same PDF?", answer: "Yes, one after another. Download your signed copy, send it to the next person and let them add theirs. For a fixed signing order or a log of who signed, use an e-sign service." },
      { question: "Can I sign a W-9 with this tool?", answer: "Yes, if your client accepts it. The IRS says a typed name alone is not enough, so add a signature, a date and a short statement that you signed electronically. See our W-9 guide for the details." },
      { question: "Does it add a watermark?", answer: "No. The download contains your document and the items you placed on it." },
    ]}
  /></div></>;
}
