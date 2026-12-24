import type { Metadata } from "next";
import { HowToJsonLd } from "@/components/seo/JsonLd";
import { ToolBreadcrumb } from "@/components/seo/ToolBreadcrumb";
import { ValueWrapper } from "@/components/seo/ValueWrapper";
import { toolSources } from "@/content/tool-supplements";

const title = "Convert PDF to Grayscale or Black and White Free";
const description = "Turn a color PDF into grayscale, or into true 1-bit black and white at 300 DPI for court filing and low-ink printing. Preview it first. No upload.";
const steps = [
  "Choose your color PDF. It can have up to 50 pages.",
  "Choose Grayscale for photos and shaded tables, or Black and white only for printed text.",
  "For black and white, move the darkness slider until thin letters are complete and shadows are gone.",
  "Press Convert PDF and compare the two file sizes.",
  "Download the result and check stamps, signatures and small print.",
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://multipdfdoc.com/pdf/grayscale" },
  openGraph: { title, description, url: "https://multipdfdoc.com/pdf/grayscale" },
};

export default function GrayscaleLayout({ children }: { children: React.ReactNode }) {
  return <><ToolBreadcrumb name="PDF to black and white" href="/pdf/grayscale" /><HowToJsonLd name="How to convert a PDF to black and white" steps={steps} />{children}<div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10"><ValueWrapper
    sources={toolSources["pdf/grayscale"]}
    lastUpdated="December 24, 2026"
    title="Grayscale or Black and White: What Changes in Your PDF"
    subtitle="Which mode to choose, what happens to the file size and when to leave the color in."
    howToSteps={steps}
    sections={[
      {
        heading: "Two modes that people mix up",
        content: `Grayscale keeps up to 256 shades of grey. A photo still looks like a photo, and a light stamp stays light. Black and white has no greys at all. Every dot is either black or white, like a fax.

The second type is what many US courts mean when they ask for black and white scans. The bankruptcy court for the Northern District of Texas, for example, asks for 300 DPI, black and white, and not grayscale. Our black and white mode creates a true 1-bit image at 300 DPI, not a grey picture that only looks similar.`,
      },
      {
        heading: "Choosing the darkness",
        content: `In black and white mode, each dot has to go one way or the other. The darkness value is the dividing line. Everything darker than the line becomes black, and everything lighter becomes white.

Raise the value if thin letters, pencil or a pale stamp disappear. Lower it if a shadow along the fold turns into a black bar. The preview shows page 1, so pick a value that suits the most difficult page and check the others after converting. If one setting cannot serve all pages, split the file and convert the parts separately.`,
      },
      {
        heading: "What happens to the size",
        content: `A color scan usually gets smaller. True black and white pages of typed text are often a fraction of the original size. A noisy background works against this, because every speck has to be stored.

A PDF made on a computer behaves in the opposite way. Its text is stored as letters, not as dots, and takes very little space. Turning it into images makes it larger. The tool shows the size before and after, so you can decide. If you only need a smaller file, use the compressor.`,
      },
      {
        heading: "What you lose",
        content: `Pages become pictures. Text can no longer be selected or searched, links and form fields stop working, and a digital signature does not carry over. A screen reader cannot read the result. If someone needs an accessible file, send the original as well.

Color can carry meaning. A red "CANCELLED" stamp, a highlighted line or a chart with colored bars may become unclear. Look for those before you convert. In grayscale mode the picture contains only grey tones, but it is stored in a standard color format, so a very strict checking program may still describe it as RGB. Black and white mode does not have that issue.`,
      },
      {
        heading: "When to keep the color",
        content: `Some offices insist on it. The US National Visa Center asks for color scans and does not want black and white. Passport and visa photos must be in color as well. Read the instructions of the office that will receive the file before you convert anything.

For printing at home, you may not need this tool. Most printer dialogs have a "print in grayscale" option that saves color ink and leaves your file alone. Convert the PDF if you are sending it to someone else, if a shop charges more for color pages, or if a form asks for it.`,
      },
    ]}
    formula={{ title: "How a color becomes a shade of grey", formula: "grey = 0.299 × red + 0.587 × green + 0.114 × blue", explanation: "The weights reflect how bright each color looks to the eye. In black and white mode, a dot becomes white if its grey value is at or above the darkness setting, and black if it is below." }}
    tableTitle="Which mode fits your page?"
    tableHeaders={["Page content", "Grayscale", "Black and white only"]}
    tableRows={[
      ["Typed text", "Good", "Best, and usually smallest"],
      ["Signature in dark ink", "Good", "Good, check thin strokes"],
      ["Photograph", "Best", "Poor"],
      ["Pale stamp or pencil", "Best", "Raise the darkness"],
      ["Shaded table", "Best", "Shading may turn solid"],
      ["Resolution used", "200 DPI", "300 DPI"],
    ]}
    faqs={[
      { question: "Is grayscale the same as black and white?", answer: "No. Grayscale has shades of grey. Black and white uses only black and white dots and is what some courts ask for." },
      { question: "Will converting make my PDF smaller?", answer: "Color scans usually shrink. PDFs made on a computer often grow, because their text is turned into images. The tool shows both sizes." },
      { question: "Can I still search the text afterwards?", answer: "No. The pages become images. Keep the original if you need searchable text." },
      { question: "How many pages can I convert?", answer: "Up to 50 at a time, to protect your device’s memory. Split longer files first." },
      { question: "Is my PDF uploaded?", answer: "No. Each page is converted in your browser." },
    ]}
  /></div></>;
}
