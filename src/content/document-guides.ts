import type { ArticleContent } from "@/components/seo/ArticleGuide";

const DATE = "2026-12-24";
const maskedAadhaar = { title: "What is masked Aadhaar?", publisher: "UIDAI", url: "https://www.uidai.gov.in/283-faqs/aadhaar-online-services/e-aadhaar/1887-what-is-masked-aadhaar.html" };
const nvcScanning = { title: "Step 8: Scan collected documents", publisher: "U.S. Department of State", url: "https://travel.state.gov/content/travel/en/us-visas/immigrate/the-immigrant-visa-process/step-8-scan-collected-documents.html" };
const visaPhoto = { title: "Photo requirements", publisher: "U.S. Department of State", url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html" };
const visaDigital = { title: "Digital image requirements", publisher: "U.S. Department of State", url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html" };
const courtMetadata = { title: "Editing metadata in court documents", publisher: "U.S. Bankruptcy Court, Southern District of Georgia", url: "https://www.gasb.uscourts.gov/sites/gasb/files/OCP-159%20-%20editing%20metadata%20in%20court%20docs.pdf" };
const hiddenData = { title: "Hidden personal information in documents", publisher: "Information Commissioner’s Office (UK)", url: "https://cy.ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/disclosing-documents-to-the-public-securely/avoid-an-accidental-breach-when-personal-information-is-hidden-in-documents" };
const qpdf = { title: "qpdf command-line options", publisher: "QPDF project", url: "https://qpdf.readthedocs.io/en/stable/cli.html" };
const tesseract = { title: "Improving the quality of the output", publisher: "Tesseract OCR project", url: "https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html" };
const scoirLimit = { title: "PDF upload errors: Common App 2 MB limit and encrypted files", publisher: "Scoir Help Center", url: "https://help.scoir.com/article/vczcrf0k1z-counselors-pdf-upload-errors" };
const txnbScanning = { title: "Scanning guidelines", publisher: "U.S. Bankruptcy Court, Northern District of Texas", url: "https://www.txnb.uscourts.gov/content/scanning-guidelines" };
const ohnbScanning = { title: "Creating PDF documents for CM/ECF", publisher: "U.S. Bankruptcy Court, Northern District of Ohio", url: "https://www.ohnb.uscourts.gov/content/creating-pdf-documents-cmecf" };

export const kycWatermarkGuide: ArticleContent = {
  title: "How to Watermark Aadhaar or Passport Copies “FOR KYC ONLY”",
  description: "Sharing an ID copy for a SIM, rental or bank form? See what to write in the watermark, where to put it and how to mask your Aadhaar number first.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I watermark an ID copy for KYC?",
    answer: "Write the purpose, the company name and the date across the copy, for example “For KYC with ABC Bank only, 24 Dec 2026”. Repeat it over the photo and number without hiding either. Merge it into the page, then share the copy. For Aadhaar, use the masked version first.",
  },
  tool: { href: "/pdf/watermark", label: "Watermark an ID copy on your device" },
  comparison: {
    heading: "Which ID copy should you share?",
    headers: ["Type of copy", "Shows the full number?", "Shows its purpose?", "Use it when"],
    rows: [
      ["Plain photocopy", "Yes", "No", "Only if nothing else is accepted"],
      ["Watermarked copy", "Yes", "Yes", "The office needs the full document"],
      ["Masked Aadhaar", "Last 4 digits only", "No", "Proof of identity without the full number"],
      ["Masked Aadhaar with a watermark", "Last 4 digits only", "Yes", "Hotels, rentals and private offices"],
    ],
    note: "The organization decides what it accepts. Ask before you visit or upload.",
  },
  related: [
    { href: "/pdf/redact", label: "Black out a number the office does not need" },
    { href: "/pdf/from-image", label: "Combine the front and back photos into one PDF" },
    { href: "/pdf/compress", label: "Bring the copy under a KYC portal’s KB limit" },
    { href: "/blog/password-protect-pdf-before-emailing", label: "Send the copy with a password" },
  ],
  sections: [
    { heading: "What a watermark can and cannot do", content: `A watermark ties a copy to one purpose. If someone tries to reuse a scan that says "For rental agreement with R. Mehta only, 24 Dec 2026", the person receiving it has a reason to ask questions. It also helps you trace a leak, because every copy you hand out can carry a different name.

It does not make the copy secret. The name, photo and address are still readable, because the office needs to read them. A watermark is a deterrent and a label. It works best together with sharing less: a masked number, only the pages asked for, and only to people who need them.` },
    { heading: "What to write", content: `Use three short parts: purpose, recipient and date. Good examples are "For KYC with ABC Bank only, 24 Dec 2026" or "Rental application, Flat 12, for landlord use only". Avoid a bare "COPY", which says nothing about who may use it.

Write in a language the recipient reads. Our tool draws the text with your device’s fonts, so Hindi and other scripts work if your device can display them. Keep it under about 60 characters. Long sentences become too small to read when they repeat.` },
    { heading: "Where to put it and how strong to make it", content: `Let the text run across the photo and the number, not around the edge, because edges can be cropped. Repeating it diagonally over the whole page makes cropping pointless. A strength of 20 to 30 percent is usually enough to be seen on a printout while the details stay readable.

Check the result at normal size. Can you read the name, number and date of birth? Can you read the watermark? Both answers should be yes. A copy that is too heavily marked may be rejected, and you will be asked for a plain one.` },
    { heading: "Step by step", content: `1. For Aadhaar, download the masked version from UIDAI if the office accepts it. It replaces the first eight digits and shows only the last four.
2. Open the watermark tool and choose your PDF or photo. A photo becomes a one-page PDF.
3. Press FOR KYC ONLY, then add the company name and today’s date on the next lines.
4. Keep "Repeat across the page" on, and tick "Merge the watermark into the page". Merging turns the page into one picture, so the mark cannot be selected and deleted as a separate object.
5. Download the PDF and open it to check that everything is readable.
6. Make a new copy for each organization instead of sending the same file everywhere.` },
    { heading: "What the government has said about Aadhaar copies", content: `In May 2022, a UIDAI regional office advised people not to share Aadhaar photocopies and to use masked Aadhaar instead. The IT ministry soon withdrew that notice and said people should use normal prudence when they use and share their numbers. So sharing a copy is not banned, and masked Aadhaar remains an official option.

We found no official rule that requires a watermark or gives set wording for one. Treat it as your own precaution. For a bank or telecom KYC process, follow the instructions of that company, since some use an online Aadhaar check and need no photocopy at all.` },
    { heading: "If someone refuses a watermarked copy", content: `Ask what worries them. Often it is readability, and a lighter mark solves it. Offer to show the original in person while they keep the marked copy. If they need a clean scan for a government system, ask who will store it and for how long.

Be careful when a stranger insists on a clean photo of your ID over chat, especially for a job, a loan or a delivery you did not expect. You can say no. A real office can explain why it needs the document and give you another way to submit it.` },
  ],
  faqs: [
    { question: "Is a watermarked Aadhaar copy valid for KYC?", answer: "It depends on the organization. Many accept a copy if every detail is readable. Some use online verification and do not need a copy. Ask first, and keep the watermark light." },
    { question: "Can a watermark be removed?", answer: "A determined person can try to edit any image. A repeated mark that crosses the photo and number and is merged into the page is much harder to remove cleanly than a single line in a corner." },
    { question: "Should I write my signature on the copy too?", answer: "Some offices ask for a self-attested copy, which means your signature and date on the page. Add it only when asked, and place it next to the purpose." },
    { question: "Does the watermark tool upload my ID?", answer: "No. The page is drawn and saved in your browser. Your ID is not sent to our server." },
  ],
  sources: [maskedAadhaar, { title: "Government withdraws advisory against sharing photocopy of Aadhaar", publisher: "YourStory", url: "https://yourstory.com/2022/05/govt-withdraws-advisory-against-sharing-photocopy-aadhaar" }],
};

export const metadataGuide: ArticleContent = {
  title: "How to Remove the Author, Dates and Location from a PDF",
  description: "Your PDF may carry your name, software, edit dates and photo GPS data. See what is hidden, remove it in one step and check that the clean copy is empty.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I remove metadata from a PDF?",
    answer: "Open the PDF in a metadata removal tool, look at what it finds, and save a clean copy without the author, dates, hidden XMP data, photo location, attachments and scripts. Then open the document properties of the new file. The author and title fields should be empty.",
  },
  tool: { href: "/pdf/flatten", label: "See and remove hidden PDF data" },
  comparison: {
    heading: "What a PDF can reveal without showing it",
    headers: ["Hidden item", "What it can reveal", "Removed by printing to PDF?", "Removed by our tool?"],
    rows: [
      ["Author and title", "Your name, or a previous client’s", "Usually replaced, not always emptied", "Yes"],
      ["Creation and edit dates", "When you really wrote it", "Replaced with new dates", "Yes"],
      ["Software name and version", "What you use at work", "Replaced with the printer’s name", "Yes"],
      ["Photo EXIF data", "Phone model, time, sometimes GPS", "Often, not always", "Yes, in JPEG photos"],
      ["Comment author names", "Who reviewed the file", "Depends on print settings", "Yes"],
      ["Attached files", "A whole second document", "Yes", "Yes"],
    ],
  },
  related: [
    { href: "/pdf/redact", label: "Remove private text that is visible on the page" },
    { href: "/blog/flatten-fillable-pdf-lock-answers", label: "Lock form answers at the same time" },
    { href: "/blog/redact-pdf-black-box-not-enough", label: "Why covering text is not enough" },
  ],
  sections: [
    { heading: "See it for yourself first", content: `Open any PDF you have made and look at its properties. In most readers that is File, then Properties, or Command+I on a Mac. You will often find your full name, the program you used and the exact minute the file was created. If you started from an old template, you may find someone else’s name.

That is the easy part to see. PDFs can also hold a second copy of the same details in a block called XMP, plus data stored inside each photo. Many readers do not show those. A file can look empty in the properties window and still carry your name.` },
    { heading: "When it matters", content: `Often it does not. Nobody minds that your holiday itinerary was made in Word. It matters when the file goes to someone who could use the detail: a client who sees another client’s name in the title field, an anonymous reviewer whose name is in a comment, or a landlord who can see a photo’s location.

Courts take it seriously too. The bankruptcy court for the Southern District of Georgia tells filers that PDFs keep details such as author, title, dates and the program used, and that a document based on an older one can show the wrong author. The UK privacy regulator also warns organizations about personal information hidden in documents they publish.` },
    { heading: "Remove it in four steps", content: `1. Open the tool and choose your PDF. It lists the hidden data it finds, before changing anything.
2. Leave "Remove hidden data" ticked. If the file has form fields or comments, decide whether to flatten them as well.
3. Press Clean this PDF. The tool removes the properties, XMP blocks, JPEG photo metadata, attachments and scripts, then rewrites the file so that the deleted pieces are really gone.
4. Download the copy and check its properties in your own reader.

The rewrite in step 3 matters. Some editors only mark old data as unused, and it stays inside the file where a simple tool can find it.` },
    { heading: "What stays in the file", content: `The words and pictures on the page do not change. If your name is in the footer, it is still there. If a scanned letter shows a reference number, so does the clean copy. Use a redaction tool for anything visible.

Some technical details also stay, because the file needs them: page size, fonts and image dimensions. Font names can sometimes hint at the program that was used. Metadata inside formats other than JPEG is uncommon in PDFs, but the tool does not search every possible place. If your safety depends on staying anonymous, get advice from a specialist, and think about writing style and printer marks as well.` },
    { heading: "Clean the file name and the source as well", content: `A file called "Priya_Sharma_resignation_final2.pdf" undoes the work. Rename it. Then think about where the PDF came from. If you will export it again next week, the author name will come back, because it is stored in the Word file or in your account settings.

In Word, look under File, then Info, for the option to inspect the document. Setting the author field once in your template saves you from cleaning every export. Phones let you turn off location for the camera, which stops GPS data at the source.` },
    { heading: "A note on honesty", content: `Removing your home address from a photo is sensible. Removing dates from a document because someone asked when it was written is a different matter. In a dispute, an audit or a court case, metadata can be evidence, and deleting it from the only copy can get you into trouble.

Keep the original, untouched, in a private folder. Share the clean copy. If you have been told to preserve records, do not alter anything, and ask your lawyer how to produce the file.` },
  ],
  faqs: [
    { question: "Does removing metadata change how the PDF looks?", answer: "No. The pages look the same and text stays selectable. Only hidden information, attachments and scripts are removed." },
    { question: "Can a PDF contain GPS location?", answer: "Yes, if it includes a JPEG photo that still has its camera data. Many programs strip it when they build a PDF, but some copy the photo unchanged." },
    { question: "Does compressing a PDF remove the author name?", answer: "Not necessarily. Compression and metadata removal are separate jobs. Check the properties of the compressed file." },
    { question: "Is my PDF uploaded to check its metadata?", answer: "No. The tool reads the file in your browser and shows you the result there." },
  ],
  sources: [courtMetadata, hiddenData, qpdf],
};

export const flattenGuide: ArticleContent = {
  title: "Flatten a Fillable PDF So Your Answers Can’t Be Edited",
  description: "A filled PDF form can still be changed after you send it. Flatten it to lock your answers into the page, keep the text searchable and avoid upload errors.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I flatten a fillable PDF?",
    answer: "Fill in the form and save it. Open the saved file in a flatten tool, keep the form option ticked and download the new copy. Your answers become part of the page, so nobody can click a field and change them. Keep the fillable version, because flattening cannot be reversed.",
  },
  tool: { href: "/pdf/flatten", label: "Flatten a PDF form on your device" },
  comparison: {
    heading: "Ways to stop a form from being changed",
    headers: ["Method", "Fields still clickable?", "Text selectable?", "Good for"],
    rows: [
      ["Send the form as it is", "Yes", "Yes", "Drafts you want others to finish"],
      ["Flatten the form", "No", "Yes", "Final applications and signed forms"],
      ["Print and scan", "No", "No, unless you run OCR", "When ink is required"],
      ["Editing password", "Blocked in most readers", "Yes", "Discouraging casual edits"],
      ["Certificate signature", "Changes are detected", "Yes", "Files that must prove they are unchanged"],
    ],
    note: "Flattening removes the fields. It does not stop someone from using a PDF editor to alter the page itself.",
  },
  related: [
    { href: "/pdf/sign", label: "Add your signature before you flatten" },
    { href: "/pdf/protect", label: "Add an editing password after you flatten" },
    { href: "/blog/nvc-4mb-limit-combine-documents", label: "Prepare forms for an NVC upload" },
    { href: "/blog/remove-pdf-metadata-author-location", label: "Remove hidden details as well" },
  ],
  sections: [
    { heading: "What flattening does", content: `A fillable PDF has two layers. The printed form is the page. The boxes you type in are separate objects that sit on top. Your answer lives in the box, not on the page, so anyone with a PDF reader can click it and type something else.

Flattening draws the answers onto the page and deletes the boxes. The file looks the same, but there is nothing left to click. Because the answers are drawn as text, you can still search and copy them. That makes it better than a scan for anyone who has to process your form.` },
    { heading: "When you need it", content: `The best-known case is a portal that says no. The U.S. National Visa Center, for example, does not accept PDFs that can be modified, password-protected files or zip files. A form that is still fillable can fall under that rule.

Flattening also fixes some odd display problems. Answers sometimes vanish on a phone, in an email preview or on a printer, because that program does not draw form fields. Once they are part of the page, every viewer shows them. And it is a sensible last step before you email a rental form, a tax form for a client or an application you have signed.` },
    { heading: "Do things in this order", content: `1. Fill in every field and save the file in the program you used to fill it in.
2. Reopen the saved file and read it from top to bottom. This is your last chance to fix a typing error easily.
3. Add your signature and date. Our signing tool keeps the form fields, so do this before flattening.
4. Flatten the signed copy. Remove hidden data in the same step if you like.
5. Open the result and click where a box used to be. Nothing should happen.
6. Store the fillable version under a name such as "application-editable.pdf".

If the file already has a certificate-based digital signature, stop. Flattening changes the file, so that signature will show as invalid.` },
    { heading: "Check these details afterwards", content: `Look at tick boxes and drop-down lists first. They are drawn from small pictures stored in the form, and a badly made form can be missing some of them. Then check long answers. If text was cut off inside a small box, it is still cut off on the page, and now you cannot scroll to read the rest.

Names in scripts other than Latin deserve a second look. If the program you used saved them properly, they carry over. If not, they may show as blank boxes. In that case, print the filled form to PDF from the program where it looks right.` },
    { heading: "What it does not protect", content: `Flattening is not a seal. Someone with an editor can still cover a line and type over it, as they could with any PDF. If a later change must be detectable, use a certificate-based signature. If you only want to discourage edits, add an editing password after flattening, as long as the portal accepts protected files. Many do not.

Comments are flattened too. Highlights and typed notes that are visible on the page stay visible. The text hidden inside a closed sticky note is removed, so copy anything you need first.` },
    { heading: "If the form does not open in the tool", content: `Some forms restrict editing with an owner password, and the tool will ask you to unlock the file first. Do that only if you have the right to change the document. A few older government forms use a format called XFA, which many programs cannot draw. They often show a page that says "Please wait". Open those in the program the agency recommends, fill them in there and print to PDF.` },
  ],
  faqs: [
    { question: "Can I unflatten a PDF?", answer: "No. The fields are gone. You can only go back to the fillable copy you saved, so keep it." },
    { question: "Is flattening the same as compressing?", answer: "No. Flattening removes form fields and comments as separate objects. The size may change a little, but that is not its purpose." },
    { question: "Will my signature stay after flattening?", answer: "A signature that you drew or placed as an image stays. A certificate-based digital signature becomes invalid, because the file has changed." },
    { question: "Do links still work?", answer: "Yes. Our tool keeps web links and links between pages. It removes form fields, comments and markups." },
  ],
  sources: [nvcScanning, qpdf],
};

export const bankCompressionGuide: ArticleContent = {
  title: "Compress a Scanned Bank Statement Under 500KB or 1MB",
  description: "Scanned statements are often 5MB or more. Work out what size each page can be, shrink the PDF and keep every digit readable for loan, visa or rent forms.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I compress a scanned bank statement to 500KB?",
    answer: "Remove pages you were not asked for, then compress with a 500KB target. Divide the limit by the number of pages: six pages leave about 83KB each, which is workable in greyscale. If digits blur, download the original PDF from your bank instead, because it is usually far smaller.",
  },
  tool: { href: "/pdf/compress", label: "Compress a statement to a KB target" },
  comparison: {
    heading: "How much room does each page get?",
    headers: ["Pages", "Under 500KB", "Under 1MB", "What to expect"],
    rows: [
      ["2", "250KB each", "512KB each", "Color scans usually fit"],
      ["4", "125KB each", "256KB each", "Fine in greyscale, tight in color"],
      ["6", "83KB each", "170KB each", "Use greyscale and check small print"],
      ["12", "41KB each", "85KB each", "Digits may blur; split the file or ask for a higher limit"],
    ],
    note: "These are simple divisions, not promises. Results depend on the scan. 1MB is counted as 1,024KB.",
  },
  related: [
    { href: "/pdf/grayscale", label: "Remove color before you compress" },
    { href: "/pdf/split", label: "Keep only the months you were asked for" },
    { href: "/blog/redact-bank-statement-rental-application", label: "Hide account details a landlord does not need" },
    { href: "/blog/pdf-compression-keep-text-selectable", label: "Shrink a digital PDF without losing text" },
  ],
  sections: [
    { heading: "First, avoid the scan", content: `The best compression is not scanning at all. A statement downloaded from net banking stores its text as text. It is sharp at any zoom, and a page often takes only a few dozen kilobytes. A photo or scan of the same page stores millions of colored dots.

So check whether your bank lets you download the months you need. If the download has a password, unlock it with the password your bank gave you, because many upload forms reject protected files. Scan only if paper is all you have, or if the form asks for a stamped copy from the branch.` },
    { heading: "Do the page arithmetic", content: `Divide the limit by the number of pages before you start. It takes ten seconds and tells you if the target is realistic. A 500KB limit with four pages leaves 125KB for each, which is workable. With twelve pages it leaves about 41KB, and small digits in a table will probably suffer.

If the numbers look bad, cut pages before you cut quality. Most forms ask for three or six months, not a year. Drop blank backs and advertising pages, unless the form asks for the complete statement. Some lenders do, and a missing "page 5 of 6" can cause a rejection.` },
    { heading: "Shrink it in the right order", content: `1. Split out the pages you need.
2. If color carries no meaning, convert to greyscale. Leave stamps in color if the form asks for color scans.
3. Compress with the target set a little under the limit, for example 480KB for a 500KB form. Portals do not all count a kilobyte the same way.
4. Open the result and read the smallest numbers on the busiest page at 100 percent zoom.
5. If they are not clear, go back to step 1 with fewer pages. Do not compress the compressed file again, because each round adds damage.` },
    { heading: "Which digits to check", content: `Blurring hits some characters harder than others. A 3, an 8 and a 6 start to look alike, and a decimal point can disappear. Check the account number, the opening and closing balance and two or three transactions against the original.

A useful test is to add up one short section from the compressed copy only. If you have to guess a digit, so will the person reading it. A clear file slightly under the limit is worth more than the smallest possible one.` },
    { heading: "Scan better next time", content: `If you have to scan, use 150 to 200 DPI and greyscale. A color scan at 600 DPI has many times more data and does not make a statement easier to read. Lay the page flat, close the lid and turn off any "photo" mode.

With a phone, use a document scanning app instead of the camera. It straightens the page and evens out the shadows, and even lighting compresses much better than a grey gradient across the paper.` },
    { heading: "If the limit still cannot be met", content: `Look for a second upload field. Many forms let you add "other documents", so months one to three can go in one file and four to six in another. Name them clearly: "statement-jul-sep-2026.pdf".

If there is only one field, ask the office. "My six-month statement is readable at 1.2MB. Can I email it or upload it in two parts?" is a normal question. Sending an unreadable file and hoping for the best usually costs you more time.` },
  ],
  faqs: [
    { question: "Why is my scanned statement so large?", answer: "Each page is stored as a picture, often in color and at a high resolution. A statement downloaded from the bank stores text instead, so it is much smaller." },
    { question: "Will compression change the figures?", answer: "It does not edit numbers, but strong compression can blur them until they are hard to read. Compare key figures with the original before you submit." },
    { question: "Can I compress a password-protected statement?", answer: "Unlock it first with the password from your bank, then compress the unlocked copy. Store or delete that copy with care, since it no longer has a password." },
    { question: "Is it safe to compress bank statements online?", answer: "Check whether the site uploads your file. Our compressor works inside your browser, so the statement is not sent to a server." },
  ],
  sources: [qpdf, { title: "HTMLCanvasElement.toBlob() quality parameter", publisher: "Mozilla MDN", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob" }],
};

export const rotatedOcrGuide: ArticleContent = {
  title: "OCR a Sideways or Locked Scanned PDF on Your Computer",
  description: "OCR gives nonsense when pages are sideways, and nothing when a PDF is locked. Unlock, rotate and read the text in the right order without an upload.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "Why does OCR fail on my scanned PDF?",
    answer: "The usual reasons are a password, sideways pages or a poor scan. Unlock the file with its password, rotate every page so the text reads left to right, and then run OCR on all pages. Check names, dates and amounts by eye, because OCR can swap similar characters.",
  },
  tool: { href: "/pdf/to-text", label: "Run OCR in your browser" },
  comparison: {
    heading: "What the OCR result tells you",
    headers: ["What you see", "Likely cause", "Fix"],
    rows: [
      ["Error before it starts", "PDF has a password", "Unlock it with the password first"],
      ["Random letters and symbols", "Page is sideways or upside down", "Rotate the page, save and run OCR again"],
      ["Only headings appear", "Mixed digital and scanned page", "Turn on OCR for every page"],
      ["Words run together", "Two columns read as one line", "Crop or split the columns"],
      ["Many wrong characters", "Low resolution, shadow or blur", "Scan again at 300 DPI"],
      ["Wrong alphabet", "Text is not English", "Use OCR software with that language"],
    ],
  },
  related: [
    { href: "/pdf/unlock", label: "Unlock a PDF with its password" },
    { href: "/pdf/organize", label: "Rotate sideways pages" },
    { href: "/blog/extract-text-mixed-scanned-pdf", label: "Handle PDFs that mix digital and scanned pages" },
    { href: "/blog/extract-invoice-line-items-from-pdf", label: "Get line items out of an invoice" },
  ],
  sections: [
    { heading: "Fix the file before you run OCR", content: `OCR compares shapes on the page with letters it knows. It expects dark text on a light background, in straight lines, the right way up. When a page breaks one of those rules, the software does not stop. It guesses, and gives you a page of confident nonsense.

So most OCR problems are solved before OCR starts. Open the PDF and look through all the pages. Is there a password? Are any pages sideways? Is there a dark shadow along the fold? Two minutes here saves you from correcting the text line by line.` },
    { heading: "Step 1: unlock, if you are allowed to", content: `If the PDF asks for a password, the text tool cannot read it. Open the unlock tool, type the password and save an unlocked copy. You need the real password: the tool decrypts the file, it does not break it.

Some PDFs open without a password but block copying. The owner set that restriction on purpose. Check that you have the right to extract the text before you go further. Delete the unlocked copy when you are done if the document is private.` },
    { heading: "Step 2: turn the pages the right way", content: `Scanners often feed landscape pages in sideways. Your PDF viewer’s rotate button may only change what you see, not the saved file. Use the organize tool instead: rotate the pages that need it, check the order and save a new PDF.

Look at every page, because a 40-page scan can have three sideways tables in the middle. A slight tilt of a degree or two is usually fine. If lines clearly climb across the page, scan it again; the organize tool turns pages in steps of 90 degrees only.` },
    { heading: "Step 3: run OCR and pick the right mode", content: `Open the corrected PDF in the text tool. If you can select some words in the original but not others, turn on OCR for every page. Otherwise the tool may take the few digital words it finds and skip the picture.

The first run downloads the recognition engine and English language data, so it takes longer. After that, expect a few seconds per page, and more on a phone. If you have a long document, split it and work through it in parts. Everything runs on your device, so an older laptop will feel the load.` },
    { heading: "Step 4: check what OCR gets wrong", content: `Errors are not random. The number 0 becomes the letter O, 1 becomes l, 5 becomes S, and "rn" turns into "m". Those are harmless in a novel and serious in an account number. Search the text for each figure that matters and compare it with the scan.

Tables need extra care. OCR reads across the page, so the numbers usually come out in the right order, but the columns are lost. Stamps and signatures over text cause gaps. Handwriting is not supported; the engine is made for printed letters.` },
    { heading: "When to scan again", content: `If more than one word in twenty is wrong, fixing the scan is faster than fixing the text. The people who make the Tesseract engine recommend at least 300 DPI, along with even lighting and a clean border. Use greyscale, lay the page flat and wipe the scanner glass.

If you only have a photo, take it from straight above in daylight. If the document exists somewhere as a digital file, ask for that. A five-minute email often beats an hour of corrections.` },
  ],
  faqs: [
    { question: "Can I OCR a password-protected PDF?", answer: "Not directly. Unlock it first with the correct password, then run OCR on the unlocked copy." },
    { question: "Does OCR work on handwriting?", answer: "Our tool is made for printed English. Handwriting gives unreliable results, so type those parts yourself." },
    { question: "Will I get a searchable PDF?", answer: "No. The tool gives you text to copy or download. It does not write a hidden text layer back into the PDF." },
    { question: "Is my scan uploaded for OCR?", answer: "No. The recognition engine is downloaded to your browser and reads the pages there. Your document is not sent anywhere." },
  ],
  sources: [tesseract, { title: "Tesseract.js API", publisher: "Tesseract.js maintainers", url: "https://github.com/naptha/tesseract.js/blob/master/docs/api.md" }],
};

export const invoiceExtractionGuide: ArticleContent = {
  title: "Copy Invoice Line Items from a PDF into a Spreadsheet",
  description: "Get dates, amounts and line items out of a multi-page PDF invoice, rebuild the columns in a spreadsheet and use the total to catch copying mistakes.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I get invoice data from a PDF into Excel?",
    answer: "Extract the text from the PDF, paste it into a spreadsheet and split each line into description, quantity, rate and amount. Then add up the amounts and compare the sum with the invoice subtotal. If they match, your copy is probably right. If not, look for a missed line.",
  },
  tool: { href: "/pdf/to-text", label: "Extract the text from an invoice" },
  comparison: {
    heading: "Pick a method by the number of invoices",
    headers: ["Situation", "Method", "Effort", "Main risk"],
    rows: [
      ["One short digital invoice", "Select, copy and paste", "A minute", "Columns collapse"],
      ["A long digital invoice", "Extract text, then split columns", "10 to 15 minutes", "Descriptions on two lines"],
      ["A scanned invoice", "OCR, then check every figure", "15 minutes or more", "Wrong digits"],
      ["Dozens every month", "Accounting software with import", "Setup time", "Cost, and uploading documents"],
      ["Same supplier every month", "Ask for a CSV or Excel export", "One email", "None worth mentioning"],
    ],
  },
  related: [
    { href: "/pdf/split", label: "Pull the line-item pages out of a long PDF" },
    { href: "/blog/ocr-rotated-locked-scanned-pdf", label: "Fix sideways or locked scans before OCR" },
    { href: "/receipt", label: "Record the expense for your books" },
    { href: "/blog/invoice-discount-before-or-after-tax", label: "Check how the discount and tax were worked out" },
  ],
  sections: [
    { heading: "Why a table falls apart when you copy it", content: `A PDF does not contain a table in the way a spreadsheet does. It contains instructions such as "draw 125.00 at this point". The columns exist only because your eye lines them up. When you copy, the program collects the words in reading order and the positions are lost.

That is why you often get "Website maintenance 4 25.00 100.00" on one line. The good news is that the order is usually correct, so the data can be split again. Our tool gives you plain text. It does not detect tables or create an Excel file, so this guide shows you how to do the last step yourself.` },
    { heading: "Step 1: keep only the pages with line items", content: `A 14-page invoice may have three pages of items and eleven of terms. Split out the pages you need first. The text is shorter, and page headers that repeat on every sheet cause less clutter.

Then check if the PDF is digital. Try to select a single amount with your mouse. If you can, use normal extraction, which copies the exact characters. If you cannot, the page is a scan and needs OCR, so every number has to be checked.` },
    { heading: "Step 2: extract and tidy the text", content: `Run the extraction and paste the result into a plain text editor. Delete repeated headers, page numbers and the footer. Look for descriptions that wrap onto a second line and join them, so each item sits on one line.

Next, look for amounts with separators. "1,250.00" is fine in one country and confusing in another, where the comma marks decimals. Decide on one format now. Remove currency symbols if you plan to do sums, and note the currency in the column heading.` },
    { heading: "Step 3: split the lines into columns", content: `Paste the cleaned lines into one column of your spreadsheet. If the items follow a pattern, work from the right. The last number is the line amount, the one before it is the rate, and the one before that is the quantity. Everything left over is the description.

Excel can often do this from one example. Type the amount from the first line in the next column, start typing the second, and accept the suggestion from Flash Fill. Google Sheets offers something similar. For fewer than 20 lines, typing is often just as fast.` },
    { heading: "Step 4: let the arithmetic find your mistakes", content: `Invoices come with a built-in check. For each line, multiply quantity by rate and compare it with the amount. Then add the amounts and compare them with the subtotal. Finally, compare your tax and total with the printed ones.

Suppose the invoice says $2,340.00 and your column adds up to $2,215.00. The difference is $125.00, so look for a line of exactly $125.00 that you missed. If the difference is a multiple of 9, such as $27.00 or $450.00, you may have swapped two digits. A difference of one cent is usually rounding.` },
    { heading: "When to stop doing it by hand", content: `If you do this every week for the same supplier, ask for the data. Many suppliers can send a CSV file with the invoice, and most will if you ask. If you handle dozens of different layouts, accounting software with invoice capture may be worth paying for. Check where it stores your documents before you upload anything confidential.

For occasional invoices, the method above needs no account and keeps the document on your device. Save the original PDF next to the spreadsheet, so you can go back to the source when someone asks.` },
  ],
  faqs: [
    { question: "Can your tool export a table to Excel?", answer: "No. It extracts the text, which you can paste into a spreadsheet and split into columns. It does not detect tables." },
    { question: "Why are the numbers in the wrong order?", answer: "Some PDFs store text in an unusual order, for example all descriptions first and then all amounts. Copy each block into its own column and check that both have the same number of rows." },
    { question: "How accurate is OCR on invoices?", answer: "It varies with the scan. Clear print at 300 DPI usually works well, but single digits can be wrong. Always check the sums against the printed totals." },
    { question: "Can I extract data from a password-protected invoice?", answer: "Unlock it with the password from the sender first, then extract the text from the unlocked copy." },
  ],
  sources: [{ title: "PDF.js text extraction examples", publisher: "Mozilla", url: "https://mozilla.github.io/pdf.js/examples/" }, tesseract],
};

export const visaPhotoGuide: ArticleContent = {
  title: "DS-160 Photo Size: 600×600 Pixels, Under 240 KB, No Glasses",
  description: "Meet the US visa photo rules: square JPEG, 600 to 1200 pixels, 240 KB or less, head 50 to 69% of the height, no glasses. Crop and check it privately.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "What size is a DS-160 photo?",
    answer: "A US visa photo upload must be a square JPEG between 600×600 and 1200×1200 pixels and no larger than 240 KB. Your head should fill 50 to 69 percent of the height, on a plain white or off-white background. The photo must be less than six months old, without glasses.",
  },
  tool: { href: "/image/portal-resizer", label: "Crop a visa photo with the face guide" },
  comparison: {
    heading: "US visa photo rules at a glance",
    headers: ["Rule", "Requirement", "Common mistake"],
    rows: [
      ["Shape", "Square, height equal to width", "Uploading a 3.5 × 4.5 cm portrait"],
      ["Pixels", "600×600 to 1200×1200", "Enlarging a tiny photo"],
      ["File", "JPEG, 240 KB or less, in color", "PNG or HEIC from a phone"],
      ["Head height", "50% to 69% of the image", "Face too small after a full-body crop"],
      ["Background", "Plain white or off-white", "Shadow behind the head"],
      ["Glasses", "Not allowed, except rare medical cases", "Reading glasses left on"],
      ["Age of photo", "Taken within the last 6 months", "Reusing the photo from an old visa"],
    ],
    note: "Checked against the State Department pages listed below on December 24, 2026.",
  },
  related: [
    { href: "/blog/3-5-x-4-5-cm-photo-size-in-pixels", label: "Photo sizes for forms that use 3.5 × 4.5 cm" },
    { href: "/blog/nvc-4mb-limit-combine-documents", label: "Prepare documents for an immigrant visa case" },
    { href: "/blog/increase-signature-photo-size-kb", label: "Fix a photo that is too small" },
  ],
  sections: [
    { heading: "Take the photo with the crop in mind", content: `Many photo problems start before you open a computer. Stand about half a meter in front of a plain white wall, so your shadow falls low and out of the picture. Face a window for even light. Ask someone else to take the photo from about 1.2 meters away, at eye level. A selfie held at arm’s length widens the nose and shrinks the ears.

Leave plenty of space above your head and beside your shoulders. You can crop space away, but you cannot add it. Take ten shots with a neutral expression and both eyes open, and choose later.` },
    { heading: "Crop it to a square", content: `Your phone takes a 3:4 or 9:16 picture. The visa form needs a square. In the resizer, choose Photo and the 2 × 2 inch, 600 px preset, then turn on the face guide. Zoom until the top of your head and your chin touch the oval. In numbers, on a 600-pixel photo, your head from chin to crown should measure between 300 and 414 pixels.

"Top of the head" includes hair. People with high hairstyles often crop too tightly. Drag the photo until your eyes sit inside the green band, and check that your face is centered from left to right.` },
    { heading: "Get under 240 KB without ruining it", content: `At 600×600 pixels, a normal portrait usually fits under 240 KB at high quality, so you should not need heavy compression. The State Department asks for a compression ratio of 20:1 or less, which means the file should not be squeezed far below its natural size.

Do the sum for 600×600: the raw image is 600 × 600 × 3 bytes, about 1,055 KB. One twentieth of that is about 53 KB. So aim for something between roughly 60 KB and 240 KB, not the smallest file you can make. If your result is 25 KB, raise the quality.` },
    { heading: "What you must not edit", content: `Cropping, resizing and compressing are fine. Changing how you look is not. The rules say that photos must not be digitally enhanced or altered to change your appearance. Beauty filters, skin smoothing, slimming and AI-made portraits all fall on the wrong side of that line. Phones sometimes smooth faces by default, so check your camera settings.

Replacing the background with software is risky too. It often leaves a halo around the hair. If your background is not plain, take the photo again. Head coverings are allowed if you wear them daily for religious reasons and your full face is visible.` },
    { heading: "Upload it and have a backup", content: `The DS-160 form tests your photo when you upload it. That test checks the format and some basics. It is not final approval, and a consular officer can still ask for a new photo.

If the upload fails, read the exact message. "Not square" or "file too large" are fixed in the resizer. If the message is about quality, take a new photo. Print two 2 × 2 inch copies and bring them to your interview if your embassy’s instructions say so. Requirements for the interview differ between embassies, so read the page for yours.` },
    { heading: "Scanning a printed photo", content: `If you only have a studio print, the State Department says to scan a 2 × 2 inch photo at 300 pixels per inch. Two inches at 300 pixels is exactly 600 pixels, which meets the minimum. Clean the glass, save as JPEG in color, and crop away the white border.

A digital file from the studio is better than a scan. Ask for it when you have the photo taken. A print scanned at a low resolution and then enlarged will look soft and may be refused.` },
  ],
  faqs: [
    { question: "Can I use a phone photo for the DS-160?", answer: "Yes, if it meets the rules. Use the rear camera, good light and a plain white background, let someone else take it, and crop it to a square JPEG." },
    { question: "Can I wear glasses in a US visa photo?", answer: "No. Glasses are not allowed in new visa photos, except in rare medical cases with a signed statement from a doctor." },
    { question: "Is the US visa photo the same as an Indian passport photo?", answer: "Do not assume so. The US visa photo is a 2 × 2 inch square. Check the pixel size and shape on the current instructions of each application." },
    { question: "Does your tool check whether the photo will be accepted?", answer: "No. It sets the size, shape and file limit and shows a face guide for the crop. It does not judge the background, expression or likeness." },
  ],
  sources: [visaDigital, visaPhoto],
};

export const nvcGuide: ArticleContent = {
  title: "NVC 4 MB Limit: How to Combine and Shrink Visa Documents",
  description: "Prepare civil and financial documents for CEAC: one file per document, 4 MB or less, in color, no password. Merge, order and compress them on your device.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "What is the file size limit for NVC documents?",
    answer: "Each file for the National Visa Center can be up to 4 MB, as a PDF or JPEG. Scan in color, keep a document of several pages in one file, and put a translation together with its original. Files that are zipped, password-protected or still editable are not accepted.",
  },
  tool: { href: "/pdf/merge", label: "Combine document pages into one PDF" },
  comparison: {
    heading: "NVC upload rules and the tool for each",
    headers: ["NVC rule", "What it means", "How to do it"],
    rows: [
      ["4 MB or less per file", "Compress anything larger", "Compress with a target of 3,900KB"],
      ["One file per document", "An eight-page I-864 is one PDF", "Merge the pages in order"],
      ["Color, not black and white", "Do not convert to greyscale", "Compress in color"],
      ["Front and back", "Scan the back if it has stamps or writing", "Add the back as page 2"],
      ["Translation with the original", "Both in the same file", "Merge original, then translation"],
      ["No password, no editable PDF", "Unlock it and flatten forms", "Unlock, then flatten"],
      ["Right way up, nothing cut off", "Readable without turning the screen", "Rotate the pages and save"],
    ],
    note: "From the State Department’s Step 8 page, checked on December 24, 2026.",
  },
  related: [
    { href: "/pdf/from-image", label: "Turn phone photos of documents into a PDF" },
    { href: "/pdf/flatten", label: "Flatten a filled form so it is not editable" },
    { href: "/pdf/organize", label: "Rotate pages that were scanned sideways" },
    { href: "/blog/compress-pdf-200kb-uscis-passport-guide", label: "Check limits for other government portals" },
  ],
  sections: [
    { heading: "Think in documents, not in pages", content: `The upload system asks for a birth certificate, a police certificate, tax papers and so on. Each of those is one document and gets one file. A two-sided birth certificate with a three-page translation is still one document, so it becomes one five-page PDF.

Make a list before you scan. Write each required document on its own line and note the pages: front, back, translation, translator’s certificate. Then you can see what is missing before you sit down at the scanner. Do not put your whole case into one big PDF. An officer looking for a police certificate should find a file that contains only that.` },
    { heading: "Scan once, scan well", content: `Scan in color. The instructions say so clearly, even for documents that look black and white, because seals and ink colors matter. A resolution of 200 to 300 DPI keeps small print readable. Include the whole page, with its edges visible.

A phone is fine if you have no scanner. Lay the page on a dark table in daylight, hold the phone directly above it and take one photo per side. Turn the photos into a PDF, check that nothing is cut off and rotate any page that is sideways.` },
    { heading: "Put the pages in order", content: `Use the same order in every file: original front, original back, translation, translator’s statement. Leave out the back only if it is blank. If it has a stamp, a seal or even a handwritten number, include it.

Documents in the official language of the country where you will be interviewed do not need a translation. Everything else does, unless it is in English. The original and the certified translation go into the same file, so merge them before you compress.` },
    { heading: "Get under 4 MB", content: `Merge first and compress last, once. Set the target to 3,900KB, not 4,000, so a different way of counting does not push you over the limit. A five-page color scan has about 780KB for each page, which is generous. You will rarely need strong compression.

It gets harder with long financial documents. A 60-page tax return at 4 MB leaves about 66KB per page. Download a digital copy or an official transcript if you can, because it is much smaller than a scan and easier to read. If a scan is unreadable, the instructions say to scan again at a higher resolution, so do not over-compress.` },
    { heading: "Fix the three common upload errors", content: `First, a password. Bank and tax PDFs often have one. Unlock the file with your password and upload the unlocked copy.

Second, an editable form. If you filled in a form on your computer, flatten it so the fields can no longer be changed. The page also says that forms must be typed or completed, and signed in pen so that the writing shows on the scan. For forms that need your signature, print, sign and scan them instead of placing a digital image.

Third, a wrong file type. The system takes PDF, JPG and JPEG. Convert PNG or HEIC photos to PDF first.` },
    { heading: "Before you press submit", content: `Open each final file, not the draft. Read the smallest print, count the pages and check that you can read it without turning your head. Use names such as "birth-certificate-maria-lopez.pdf". Keep the originals together, because you will need them at the interview.

If you used a shared computer, delete the scans from it and empty the bin. The State Department gives the same advice. This guide covers file preparation only. For which documents your case needs, follow the instructions for your country and category, or ask an immigration lawyer.` },
  ],
  faqs: [
    { question: "Can I upload black and white scans to CEAC?", answer: "The State Department’s scanning page asks for color, not black and white. Do not convert your scans to greyscale to save space." },
    { question: "Should I merge all my documents into one PDF?", answer: "No. Upload one file for each document. Merge only the pages that belong together, such as front, back and translation." },
    { question: "What if my document is larger than 4 MB?", answer: "Compress it to just under the limit and check that it is still readable. For long financial records, use a digital original if you can get one." },
    { question: "Does USCIS use the same 4 MB limit?", answer: "Not necessarily. These rules are for the National Visa Center. Read the limit shown on the USCIS upload page for your form." },
  ],
  sources: [nvcScanning, qpdf],
};

export const photoPixelsGuide: ArticleContent = {
  title: "3.5 × 4.5 cm Photo Size in Pixels at 200, 300 and 600 DPI",
  description: "Convert 3.5 × 4.5 cm to pixels for exam, visa and job forms. See the numbers at each DPI, the formula, and how to crop and fit a 20KB to 50KB limit.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "What is 3.5 × 4.5 cm in pixels?",
    answer: "At 300 DPI, a 3.5 × 4.5 cm photo is 413 × 531 pixels. At 200 DPI it is 276 × 354 pixels, and at 600 DPI it is 827 × 1063 pixels. If your form gives its own pixel size, use that, because portals check pixels, not centimeters.",
  },
  tool: { href: "/image/portal-resizer", label: "Crop a photo to 3.5 × 4.5 cm" },
  comparison: {
    heading: "Common photo and signature sizes in pixels",
    headers: ["Size", "200 DPI", "300 DPI", "600 DPI"],
    rows: [
      ["3.5 × 4.5 cm", "276 × 354", "413 × 531", "827 × 1063"],
      ["2 × 2 inch (5.1 × 5.1 cm)", "400 × 400", "600 × 600", "1200 × 1200"],
      ["2.5 × 3.5 cm", "197 × 276", "295 × 413", "591 × 827"],
      ["4 × 5 cm", "315 × 394", "472 × 591", "945 × 1181"],
      ["3.5 × 1.5 cm (signature)", "276 × 118", "413 × 177", "827 × 354"],
      ["4 × 2 cm (signature)", "315 × 157", "472 × 236", "945 × 472"],
    ],
    note: "Rounded to the nearest pixel from centimeters ÷ 2.54 × DPI.",
  },
  related: [
    { href: "/blog/signature-photo-resize-100kb-50kb-exam-portals", label: "Bring a photo or signature under 100KB, 50KB or 20KB" },
    { href: "/blog/increase-signature-photo-size-kb", label: "Increase the KB when a file is too small" },
    { href: "/blog/ds-160-us-visa-photo-600x600-240kb", label: "US visa photos are square: see those rules" },
  ],
  sections: [
    { heading: "The formula, so you can check any size", content: `Pixels = centimeters ÷ 2.54 × DPI. There are 2.54 centimeters in an inch, and DPI is the number of dots per inch.

For the width: 3.5 ÷ 2.54 = 1.378 inches. Times 300, that is 413 pixels. For the height: 4.5 ÷ 2.54 = 1.772 inches, times 300 is 531 pixels. For millimeters, divide by 25.4 instead. With this formula you can check any size a notice gives you, including unusual ones such as 4.5 × 5 cm.` },
    { heading: "Which DPI should you use?", content: `Use what the notice says. If it only says "3.5 × 4.5 cm" and gives a KB limit, 300 DPI is a sensible choice. It prints sharply, and 413 × 531 pixels usually fits under 50KB without visible damage.

Go down to 200 DPI if the limit is very small, such as 20KB. Fewer pixels at a decent quality often look better than many pixels at a poor one. There is rarely a reason to use 600 DPI for an online form. It has four times as many pixels as 300 DPI, so the file grows and nobody sees the difference.` },
    { heading: "Centimeters mean nothing to a website", content: `A digital photo has no real size in centimeters. It has pixels. The DPI value stored in the file is just a note to a printer. You can change it from 72 to 300 in an editor without changing a single pixel.

That explains a common puzzle. Your photo "is 300 DPI", and the portal still says it is too small, because it has only 200 × 257 pixels. The portal counted pixels. Always look at the pixel size in the file’s properties.` },
    { heading: "Crop, do not stretch", content: `The shape matters as much as the size. 3.5 × 4.5 has a ratio of 7 to 9. Most phone photos are 3 to 4, which is slightly taller. If you type 413 × 531 into an editor and ignore the ratio, your face gets squashed.

Crop to the shape first, then resize. In the resizer, choose the 3.5 × 4.5 cm preset. The frame already has the right shape, so you only drag and zoom. Keep the head centered with a little space above the hair. If your notice says how much of the photo your face should cover, follow that figure.` },
    { heading: "Then fit the KB limit", content: `Set the pixel size first and the KB limit second. The tool keeps your pixels fixed and lowers the JPEG quality only as far as needed. For a range such as 20KB to 50KB, enter both numbers, and you will see a warning if the result is too small.

A plain, light background helps a lot. A patterned wall costs kilobytes that could have gone into your face. If you cannot reach the limit without blur, check whether the notice allows a smaller pixel size before you accept a poor picture.` },
    { heading: "Printing the photo at the right size", content: `To print, the DPI finally matters. A 413 × 531 pixel photo printed at 300 DPI comes out at 3.5 × 4.5 cm. Print it from a program that lets you set the size, and turn off "fit to page". Measure the first print with a ruler before you cut a whole sheet.

Photo shops can print a sheet of several copies from the same file. Give them the 600 DPI version if you have a good original, because paper shows more detail than a small web preview.` },
  ],
  faqs: [
    { question: "What is 35 × 45 mm in pixels?", answer: "It is the same as 3.5 × 4.5 cm: 413 × 531 pixels at 300 DPI." },
    { question: "Is 3.5 × 4.5 cm the same as passport size?", answer: "It is a common passport photo size in many countries, but not everywhere. The United States uses 2 × 2 inches. Follow the size in your own instructions." },
    { question: "How many KB is a 3.5 × 4.5 cm photo?", answer: "There is no fixed number. At 413 × 531 pixels, a JPEG can be anywhere from about 15KB to over 100KB, depending on quality and background." },
    { question: "Can I change the DPI to make a photo bigger?", answer: "No. Changing the DPI value does not add pixels. Start again from a larger original photo." },
  ],
  sources: [{ title: "Doc 9303, Machine Readable Travel Documents", publisher: "ICAO", url: "https://www.icao.int/publications/pages/publication.aspx?docnum=9303" }, visaDigital],
};

export const dueDateGuide: ArticleContent = {
  title: "When Is a Net 30 Invoice Due? Net 15, 30 and 60 Examples",
  description: "Count Net 15, Net 30, Net 60 and end-of-month terms correctly. Includes 2027 examples, weekend due dates and wording that clients cannot misread.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "When is a Net 30 invoice due?",
    answer: "A Net 30 invoice is due 30 calendar days after the invoice date, unless your contract says otherwise. An invoice dated January 15, 2027 is due on February 14, 2027. Weekends count. To avoid arguments, print the actual due date on the invoice next to the words Net 30.",
  },
  tool: { href: "/invoice", label: "Create an invoice with a clear due date" },
  comparison: {
    heading: "Due dates for an invoice dated Friday, January 15, 2027",
    headers: ["Term", "Due date", "Day", "How it is counted"],
    rows: [
      ["Due on receipt", "January 15, 2027", "Friday", "When the client gets it"],
      ["Net 15", "January 30, 2027", "Saturday", "Invoice date plus 15 days"],
      ["Net 30", "February 14, 2027", "Sunday", "Invoice date plus 30 days"],
      ["Net 60", "March 16, 2027", "Tuesday", "Invoice date plus 60 days"],
      ["Net 30 EOM", "March 2, 2027", "Tuesday", "End of January plus 30 days"],
      ["2/10 Net 30", "January 25 for the discount", "Monday", "2% off within 10 days, else 30"],
    ],
    note: "EOM is used in different ways. Write the date if you use it.",
  },
  related: [
    { href: "/blog/freelance-invoice-payment-terms-guide", label: "Choose payment terms and write a late-fee clause" },
    { href: "/blog/invoice-discount-before-or-after-tax", label: "Show an early-payment discount correctly" },
    { href: "/calc/freelance-tax", label: "Set money aside for tax when you get paid" },
  ],
  sections: [
    { heading: "Count calendar days from the invoice date", content: `Net 30 means the full amount is due within 30 calendar days. The invoice date is day zero, so the next day is day one. An invoice dated January 15 is due on February 14: 16 days are left in January, plus 14 in February.

"A month" and "30 days" are not the same. An invoice dated January 29, 2027 with Net 30 is due on February 28. If you had written "one month", you could argue about whether that means February 28 or March 1. Counting days avoids the question.` },
    { heading: "What starts the clock?", content: `The invoice date is the usual starting point, but the contract decides. Some companies count from the day they receive the invoice. Others count from the day someone approves it in their system. That can add a week or two without anyone being late.

Ask before the first invoice: "Do your payment terms run from my invoice date or from approval?" If it is approval, send your invoice on the day you deliver the work. And if the client needs a purchase order number, get it in advance. Without it, some companies will not process the invoice at all.` },
    { heading: "Weekends, holidays and bank delays", content: `Weekends count toward the 30 days. In the example above, February 14, 2027 is a Sunday. Unless your contract says something else, treat Monday as a realistic date for the money to arrive, and do not send a reminder on Sunday evening.

Bank transfers can take a few days, and international ones longer. Say what counts as paid: "Payment is made when the full amount reaches our account." If you need the money by the end of the month, choose a term that ends a week before.` },
    { heading: "EOM and other terms that cause confusion", content: `"Net 30 EOM" usually means 30 days after the end of the month in which the invoice was issued. For January 15, that is January 31 plus 30 days, or March 2, 2027. Some people read it as "due at the end of the month after 30 days", which gives another date.

"Due on receipt" sounds strict, but few companies can pay the same day. Expect a few days in practice. "Net 7" and "Net 14" are clear and work well for small clients. Whatever you choose, the due date in plain figures is what people act on.` },
    { heading: "Wording you can copy", content: `Put this near the total, where nobody can miss it:

Payment due: February 14, 2027 (Net 30 from the invoice date)

With an early-payment discount:

2% discount if paid by January 25, 2027. Otherwise the full amount is due by February 14, 2027.

Write the month as a word. 02/03/2027 is February 3 in the United States and March 2 in India or the United Kingdom. In our invoice generator, enter the invoice date and pick the due date yourself, so both appear on the PDF.` },
    { heading: "When the due date passes", content: `Send a short, friendly reminder on the first working day after the due date. Include the invoice number, the amount and the date, and attach the invoice again. The invoice may simply be forgotten or stuck in someone’s inbox.

A week later, call or write to the person who approves payments, not just your contact. Mention any late fee only if it is in your contract. For big amounts or long delays, check the rules where your client is based. Some countries and US states have laws about late payment to small businesses and freelancers.` },
  ],
  faqs: [
    { question: "Does Net 30 include weekends?", answer: "Yes. Net 30 normally means 30 calendar days, including weekends and holidays. If you want working days, write that in the contract." },
    { question: "Is Net 30 counted from the invoice date or delivery?", answer: "Usually from the invoice date. A contract can use the delivery, receipt or approval date instead, so check it." },
    { question: "What is better for a freelancer, Net 15 or Net 30?", answer: "Net 15 gets you paid sooner and suits small clients. Large companies often have a fixed Net 30 or longer process. For big projects, ask for a deposit." },
    { question: "Does the invoice generator work out the due date?", answer: "You choose the due date yourself. Use the counting method above, or a calendar, and check the date on the PDF before you send it." },
  ],
  sources: [{ title: "Sales price: prompt payment discounts", publisher: "Idaho State Tax Commission", url: "https://tax.idaho.gov/taxes/sales-use/guides-for-certain-groups/retailers/sales-price/" }, { title: "Prompt payment discounts (VATVAL08500)", publisher: "HM Revenue & Customs", url: "https://www.gov.uk/hmrc-internal-manuals/vat-valuation/vatval08500" }],
};

export const quarterlyTaxGuide: ArticleContent = {
  title: "2027 Quarterly Tax Due Dates: 1099 Freelancer Checklist",
  description: "All four 2027 estimated tax due dates, how much to pay, the penalty safe harbor and a short checklist to follow before each payment. With a worked example.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "When are quarterly taxes due in 2027?",
    answer: "Estimated tax for 2027 is due on April 15, June 15 and September 15, 2027, and January 18, 2028. The last payment for 2026 is due on January 15, 2027. You generally need to pay if you expect to owe the IRS $1,000 or more after withholding.",
  },
  tool: { href: "/calc/freelance-tax", label: "Estimate each quarterly payment" },
  comparison: {
    heading: "Estimated tax calendar",
    headers: ["Income earned", "Payment due", "Months covered"],
    rows: [
      ["September to December 2026", "January 15, 2027", "4"],
      ["January to March 2027", "April 15, 2027", "3"],
      ["April and May 2027", "June 15, 2027", "2"],
      ["June to August 2027", "September 15, 2027", "3"],
      ["September to December 2027", "January 18, 2028", "4"],
    ],
    note: "January 15, 2028 is a Saturday and Monday, January 17 is a federal holiday, so the date moves to Tuesday, January 18.",
  },
  related: [
    { href: "/blog/freelance-hourly-rate-1099-tax", label: "Set a rate that already covers the tax" },
    { href: "/blog/business-expense-records-receipts-rules", label: "Keep the records that lower your tax" },
    { href: "/blog/sign-w9-pdf-irs-electronic-signature-rules", label: "Send clients a signed W-9" },
    { href: "/receipt", label: "Log an expense today" },
  ],
  sections: [
    { heading: "The quarters are not quarters", content: `The IRS divides the year into payment periods of three, two, three and four months. The second payment surprises people. It is due only two months after the first and covers just April and May.

Put all four dates in your calendar now, with a reminder two weeks before each. If a due date falls on a weekend or a legal holiday, the payment is on time if you make it on the next business day. States that tax income often use similar dates, but not always, so look yours up separately.` },
    { heading: "Do you need to pay at all?", content: `The general rule is $1,000. If you expect to owe at least that much when you file, after tax withheld from any job and your credits, you should make estimated payments. Someone with a full-time job and a small side income may be covered by withholding.

There is another way out if you also have a salary: ask your employer to withhold more on Form W-4. Withholding is treated as paid evenly through the year, even if it is taken in December. That can fix a shortfall that a late estimated payment cannot.` },
    { heading: "How much to pay: two safe harbors", content: `You generally avoid the underpayment penalty if you pay the smaller of these: 90% of this year’s tax, or 100% of the tax on last year’s return. If your adjusted gross income last year was above $150,000, the second figure is 110%.

The second method is the easy one. Take the total tax from last year’s return, divide it by four and pay that each time. You may still owe money in April, but you should not owe a penalty. If your income is falling, the first method can save you from paying too much. It needs a fresh estimate each quarter.` },
    { heading: "Worked example for 2027", content: `Dana is single, has no other job and expects $80,000 of profit in 2027. Our calculator estimates $11,304 of self-employment tax and about $5,288 of federal income tax. That is $16,591 in total, or about $4,148 per payment. State tax comes on top.

Her total tax for 2026 was $12,000, and her income was under $150,000. Under the second safe harbor, she can pay $3,000 each quarter and avoid the penalty. She would then owe about $4,600 in April 2028, so she moves the difference into savings instead of spending it.` },
    { heading: "Checklist for each due date", content: `Two weeks before:
1. Add up the payments you received in the period.
2. Add up your business expenses and check that you have the receipts.
3. Run the calculator with your year so far, scaled up to a full year.
4. Compare the result with what you have already paid.

On the day:
5. Pay through your IRS online account or IRS Direct Pay. Choose "estimated tax" and the correct year. In January, that is the previous year.
6. Save the confirmation as a PDF with the date in its name.
7. Pay your state, if it applies.
8. Write the amount in your tax folder. You will need all four figures when you file.` },
    { heading: "If you miss a payment", content: `Pay as soon as you notice. The penalty works like interest, so it grows with time. Waiting for the next due date only makes it larger. You can pay any amount on any day; you do not have to wait for a quarter.

If your income came late in the year, for example one big project in November, you may not owe a penalty for the earlier quarters. The annualized method on Form 2210 lets you show when you earned the money. It is fiddly, and tax software or a tax professional can do it for you. This guide is general information, not tax advice.` },
  ],
  faqs: [
    { question: "Do I have to pay the same amount each quarter?", answer: "No. Four equal payments are simplest, but you can base each one on what you earned. Uneven payments may mean filling in Form 2210 to show why." },
    { question: "What happens if I pay too much?", answer: "You get the extra back as a refund when you file, or you can apply it to next year’s estimated tax." },
    { question: "I started freelancing this year. What is my safe harbor?", answer: "Use the total tax on last year’s return, even if it came from a job. Paying 100% of that, or 110% for higher incomes, generally protects you from the penalty." },
    { question: "Do quarterly payments include self-employment tax?", answer: "Yes. One estimated payment covers both income tax and self-employment tax." },
  ],
  sources: [
    { title: "When are quarterly estimated tax payments due?", publisher: "IRS", url: "https://www.irs.gov/faqs/estimated-tax/individuals/individuals-2" },
    { title: "Estimated taxes", publisher: "IRS", url: "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes" },
    { title: "Self-employment tax", publisher: "IRS", url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" },
  ],
};

export const expenseRecordsGuide: ArticleContent = {
  title: "Receipt or Expense Log? Rules for Home Office and Travel",
  description: "When the IRS wants a receipt, when a written log is enough, and what to record for travel, mileage and a home office. Includes 2026 rates and an example.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "Do I need a receipt for every business expense?",
    answer: "Not always. For US travel expenses, you generally need a receipt for lodging and for other costs of $75 or more. Below that, a record can be enough, but it must still show the amount, date, place and business purpose. Keeping every receipt is the safer habit.",
  },
  tool: { href: "/receipt", label: "Create an expense record" },
  comparison: {
    heading: "What to keep for each type of expense",
    headers: ["Expense", "Receipt needed?", "Also write down"],
    rows: [
      ["Hotel on a business trip", "Yes, at any price", "Trip purpose and who you met"],
      ["Travel cost of $75 or more", "Yes", "Place and business purpose"],
      ["Travel cost under $75", "Generally not required", "Amount, date, place and purpose"],
      ["Taxi or bus without a receipt", "Not if one is not readily available", "Route, amount and reason"],
      ["Business driving", "No fuel receipts with the standard rate", "Date, miles, destination and reason"],
      ["Home office, simplified method", "No bills needed", "Square feet, and that use is exclusive"],
      ["Home office, regular method", "Yes, for each bill", "Share of the home used for work"],
    ],
    note: "US federal rules, in general terms. State rules and other countries differ.",
  },
  related: [
    { href: "/pdf/from-image", label: "Combine receipt photos into one PDF" },
    { href: "/calc/freelance-tax", label: "See how expenses change your tax" },
    { href: "/blog/quarterly-estimated-tax-checklist-1099-2027", label: "Use the totals for your quarterly payment" },
  ],
  sections: [
    { heading: "A receipt and a record do different jobs", content: `A receipt comes from the seller and proves what you paid. A record comes from you and explains why. A restaurant bill shows $64 on March 3. It does not show that you were discussing a contract with a client. You need both halves.

The tax regulations ask for four things for travel: the amount, the time, the place and the business purpose. A good receipt covers the first three. Write the fourth on the back, or in your log, on the same day. A note made at the time carries far more weight than one written from memory a year later.` },
    { heading: "The $75 rule, and what it does not mean", content: `Under the federal regulations, documentary evidence such as a receipt is required for lodging while you travel, and for any other covered expense of $75 or more. For transport, a receipt is not required if one is not readily available.

It does not mean that anything under $75 is free of questions. You still have to be able to show the amount, date, place and purpose. It does not cover every kind of cost either; it belongs to the rules on travel and similar expenses. For equipment, software and supplies, keep the invoice whatever the price.` },
    { heading: "Driving: a log beats a pile of fuel receipts", content: `With the standard mileage rate, you do not need fuel receipts. You need a log. Write the date, the destination, the reason and the miles for each trip, plus the odometer reading at the start and end of the year.

2026 has two business rates: 72.5 cents a mile from January 1 to June 30, and 76 cents from July 1 to December 31. So keep the two halves apart. Take 1,000 miles in spring and 1,000 in autumn: 1,000 × $0.725 = $725, and 1,000 × $0.76 = $760, for a total of $1,485. When we checked on December 24, 2026, the IRS page did not yet list a rate for 2027.` },
    { heading: "Home office: pick a method first", content: `Both methods start with the same test. The space must be used regularly and only for your business. A desk in the corner of a bedroom can count if that corner is used for nothing else. A kitchen table does not.

The simplified method gives you $5 per square foot, up to 300 square feet, so the most you can deduct is $1,500. You do not need the bills. The regular method uses your real costs, such as rent, electricity and insurance, and the share of the home you work in. It can give a larger deduction, but you need every bill. Take a dated photo of the space either way.` },
    { heading: "A ten-minute weekly routine", content: `Pick a fixed time, for example Friday at four. Photograph the week’s paper receipts, because thermal paper fades within months. Put the photos into one PDF for the week or month. Fill in your log for anything without a receipt.

Use the same names every time: "2026-12-18-hotel-austin-184.pdf" sorts by date and tells you what it is. For cash or small costs with no receipt, our expense record tool creates a dated PDF in your own words. It is clearly marked as your own record and does not pretend to be a receipt from the seller.` },
    { heading: "How long to keep it", content: `Three years from the date you filed is the usual minimum for US federal tax. Some situations need longer, such as unreported income or property you still own. The IRS page on record keeping lists them. Digital copies are fine if they are readable and you can find them, so keep a backup.

Never create a receipt for something you did not buy, and do not change an amount. If a receipt is lost, ask the seller for a copy, find the card statement and write down honestly what happened. This is general information. Ask a tax professional about large or unusual costs.` },
  ],
  faqs: [
    { question: "Is a credit card statement enough as proof?", answer: "It shows the amount, date and seller, but not what you bought or why. Keep the receipt as well, or add a note about the business purpose." },
    { question: "Can I use a photo of a receipt?", answer: "Yes, if it is complete and readable. Photograph paper receipts early, because the print fades." },
    { question: "Can I deduct a home office if I also have a job?", answer: "Employees generally cannot claim a federal deduction for a home office. If you also run your own business from home, that business may qualify." },
    { question: "Does the expense record replace a receipt?", answer: "No. It is your own written record for costs where you have no receipt or need to explain the purpose. It is not a document from the seller." },
  ],
  sources: [
    { title: "26 CFR 1.274-5, substantiation requirements", publisher: "Cornell Legal Information Institute", url: "https://www.law.cornell.edu/cfr/text/26/1.274-5" },
    { title: "Standard mileage rates", publisher: "IRS", url: "https://www.irs.gov/tax-professionals/standard-mileage-rates" },
    { title: "Simplified option for home office deduction", publisher: "IRS", url: "https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction" },
    { title: "How long should I keep records?", publisher: "IRS", url: "https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" },
  ],
};

export const applicationPacketGuide: ArticleContent = {
  title: "Combine Application Documents into One PDF Under 2MB",
  description: "Put essays, certificates and a transcript copy into one ordered PDF for a scholarship or college form, and stay under a 2MB limit without blurry pages.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I combine application documents into one PDF under 2MB?",
    answer: "Export essays and your resume as digital PDFs, scan only what exists on paper, then merge everything in the order the form lists. Reduce the scanned pages first, because they take up most of the space. Aim for 1.9MB, and open the final file to check every page.",
  },
  tool: { href: "/pdf/college-application-binder", label: "Build an application PDF with a size gauge" },
  comparison: {
    heading: "Where the megabytes go in a typical packet",
    headers: ["Document", "Best source", "Rough size", "If it is too big"],
    rows: [
      ["Essay or statement", "Export from Word or Docs", "Under 100KB", "Leave it alone"],
      ["Resume", "Export from the editor", "Under 200KB", "Remove a large photo"],
      ["Certificate", "Phone scan, one page", "200KB to 1MB", "Lower the image quality"],
      ["Transcript copy", "PDF from the school portal", "100KB to 500KB", "Avoid printing and scanning it"],
      ["Portfolio images", "Resized JPEGs", "1MB or more", "Send a link if the form allows it"],
    ],
    note: "Sizes are rough guides from ordinary files, not limits.",
  },
  related: [
    { href: "/pdf/compress", label: "Compress a finished packet to an exact target" },
    { href: "/calc/gpa", label: "Check the GPA you list in the form" },
    { href: "/blog/weighted-vs-unweighted-gpa-college-admissions", label: "Preliminary, weighted and cumulative GPA explained" },
    { href: "/pdf/page-numbers", label: "Add page numbers to the packet" },
  ],
  sections: [
    { heading: "Check that one PDF is what they want", content: `Read the upload page before you merge anything. Many college systems have a separate field for each document, and a combined file in the wrong field can go unread. In the Common App, for example, your counselor and teachers send transcripts and recommendations themselves. You do not collect and upload those.

One combined PDF makes sense when a form has a single "supporting documents" field. Scholarships, summer programs, internships and some graduate programs work that way. If the form names an order, use exactly that order.` },
    { heading: "Know the real limit", content: `2MB is a common figure. The Scoir help center, which many US high schools use to send documents, says that Common App does not accept PDFs larger than 2MB or files that are encrypted. Other systems allow 5MB or 10MB. Look for the number next to the upload button.

Stay a little under it. Aim for 1.9MB when the limit is 2MB, because some systems count a megabyte as 1,000,000 bytes and others as 1,048,576. If your packet is 1.2MB, stop. Making it smaller only makes it worse.` },
    { heading: "Fix the biggest pages first", content: `Text pages are tiny. A five-page essay exported from Word may take less than one photo of a certificate. So do not compress the whole packet by reflex. Find the scanned pages and deal with those.

Export digital documents directly instead of printing and scanning them. Photograph certificates in daylight from straight above, and crop away the table. In the binder tool, photos are reduced when you add them, and the gauge shows the size of the packet against your limit before you download it.` },
    { heading: "Put it in an order a tired reader will like", content: `Someone may read fifty of these in an afternoon. Help them. If the form does not give an order, use this one: contents page, resume, statement, transcript copy, certificates from newest to oldest, anything else.

Label each section with plain words, such as "Personal statement" or "Debate certificate 2026". The binder tool can add a contents page and page numbers. Cut what does not help you. Six strong pages leave a better impression than twenty that include a participation certificate from years ago.` },
    { heading: "Remove what they did not ask for", content: `School documents can show a student ID, a home address or a parent’s phone number. Copies of bank letters for financial aid can show account numbers. If the form did not ask for it, cover it with the redaction tool before you add the page.

Do not use a password unless the form tells you to. Many systems cannot open protected files, and your application would look incomplete.` },
    { heading: "The five-minute final check", content: `1. Open the finished PDF on a different device, such as your phone.
2. Count the pages and compare them with your list.
3. Read the smallest text on the worst scan at normal zoom.
4. Check that every page is the right way up.
5. Look at the file name. "Lee-Dana-Scholarship-2027.pdf" is better than "scan0043.pdf".

Upload it at least a day before the deadline. Portals get slow on the last evening. Save the confirmation page or email, and keep the exact file you sent, so you can answer questions about it later.` },
  ],
  faqs: [
    { question: "Can I upload my own transcript to Common App?", answer: "Your counselor normally sends your official transcript. Some colleges ask for a self-reported or unofficial copy in their own portal. Follow the instructions of each college." },
    { question: "Why is my PDF still over 2MB?", answer: "One or two scanned photos are usually the cause. Remove pages one at a time to find the largest, then replace that scan with a smaller one." },
    { question: "Is it better to send Word files?", answer: "PDF is safer, because it looks the same on every device. Use Word only if the form asks for it." },
    { question: "Are my documents uploaded when I use the binder?", answer: "No. The packet is built in your browser. The only upload is the one you make to the college or scholarship site." },
  ],
  sources: [scoirLimit, { title: "Submitting documents", publisher: "Common App applicant support", url: "https://appsupport.commonapp.org/applicantsupport/s/article/submitting-documents-chuugsdy" }],
};

export const finalExamGuide: ArticleContent = {
  title: "What Do I Need on My Final? 20% and 30% Exam Examples",
  description: "See the exact final exam score you need to reach a C, B or A from your current grade. Includes a table, the formula and what to do if it is over 100.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I work out what I need on my final exam?",
    answer: "Multiply your current grade by the share of the course already graded, take that away from your target, and divide by the weight of the final. With 85% now, a target of 90% and a final worth 30%, you need (90 − 85 × 0.7) ÷ 0.3, or 101.7%.",
  },
  tool: { href: "/calc/final-grade", label: "Calculate the score you need" },
  comparison: {
    heading: "Final exam score needed for each goal",
    intro: "Find your current grade on the left. Each cell shows the score for a final worth 20% and then 30% of the course.",
    headers: ["Current grade", "To finish with 70%", "To finish with 80%", "To finish with 90%"],
    rows: [
      ["72%", "62% / 65%", "112% / 99%", "162% / 132%"],
      ["78%", "38% / 51%", "88% / 85%", "138% / 118%"],
      ["85%", "10% / 35%", "60% / 68%", "110% / 102%"],
      ["88%", "Already safe / 28%", "48% / 61%", "98% / 95%"],
      ["91%", "Already safe / 21%", "36% / 54%", "86% / 88%"],
    ],
    note: "Rounded to whole percent. Anything over 100% cannot be reached with the exam alone.",
  },
  related: [
    { href: "/calc/gpa", label: "See what the final grade does to your GPA" },
    { href: "/calc/words-to-pages", label: "Estimate the length of a final paper" },
    { href: "/blog/weighted-vs-unweighted-gpa-college-admissions", label: "How colleges read your GPA before graduation" },
  ],
  sections: [
    { heading: "The formula in plain words", content: `Your course grade has two parts: what you have already earned, and what the final can add. If the final is worth 30%, the rest of the course is worth 70%.

Score needed = (target − current grade × (1 − weight)) ÷ weight

Write the weight as a decimal, so 30% is 0.3. With 78% now and a target of 80%, the part you have banked is 78 × 0.7 = 54.6. You need 80 − 54.6 = 25.4 more points. The final can give up to 30, so you need 25.4 ÷ 30, which is 84.7%.` },
    { heading: "What the table shows", content: `Look along the row for 72%. A B is out of reach with a 20% final, because even a perfect paper gives you only 77.6%. With a 30% final, you need 98.7%, which is possible on paper and unlikely in practice.

Now look at 88%. An A needs 98% if the final counts 20%, but only 94.7% if it counts 30%. A heavier final gives you more room to climb. It also gives you more room to fall. The same student who scores 60% ends up with 82.4% in the first case and 79.6% in the second.` },
    { heading: "If the answer is over 100%", content: `The exam alone cannot get you there. That is worth knowing before you spend a week chasing it. Check three things. Is your current grade up to date, with every assignment entered? Is there extra credit? Does the teacher round 89.5 up to 90?

Then run the numbers again for the next grade down. If an A needs 110% and a B needs 60%, the B is safe with ordinary work. Your extra hours might do more good in another course where you are one step away from a better grade.` },
    { heading: "If the answer is very low", content: `A result of 10%, or below zero, means the grade is mathematically safe. Do not skip the exam. Some courses have a rule that you must pass the final to pass the course, whatever your average. Others drop your grade if you are absent. Look for that sentence in the syllabus.

Use the free time well. Do a light review, sleep properly and put your energy into the subject that needs it.` },
    { heading: "Find your real current grade", content: `The result is only as good as the number you put in. An online gradebook can mislead you in two ways. It may count missing work as zero, or leave it out. It may also show an average of points and not of weighted categories.

If your syllabus has categories, work it out yourself. Say homework counts 20% and stands at 95, quizzes count 20% at 80, and the midterm counts 30% at 75. That gives 19 + 16 + 22.5 = 57.5 points out of 70. Divide by 0.7, and your current grade is 82.1%.` },
    { heading: "Plan your study time with three targets", content: `Calculate three scores: the one that keeps your current letter grade, the one for the next grade up, and the one that still passes. Write them on a card. When you do a practice exam, you will know at once where you stand.

Suppose you have 85% and a 30% final. You need 68% to finish with 80, about 85% to stay where you are, and 102% to reach 90. The A is gone, so aim for the mid-80s and stop worrying about perfection. That is a calmer way to walk into an exam.` },
  ],
  faqs: [
    { question: "What if my final is worth 25%?", answer: "Use the same formula with 0.25. With a current grade of 85% and a target of 90%, you need (90 − 63.75) ÷ 0.25 = 105%, so the exam alone is not enough." },
    { question: "What if there is also a final project?", answer: "Estimate the project grade, add its points to what you have banked and use only the exam’s own weight in the formula. Try a cautious and a hopeful estimate." },
    { question: "How does a curve change the result?", answer: "If your teacher adds points to the final course grade, take them off your target first. Do not plan around a curve that has not been announced." },
    { question: "Does the calculator work for points instead of percentages?", answer: "Convert first. Divide the points you have earned by the points possible so far, and find the final’s share of all the points in the course." },
  ],
  sources: [{ title: "Weighted mean", publisher: "NIST Dataplot", url: "https://www.itl.nist.gov/div898/software/dataplot/refman2/ch2/weigmean.pdf" }],
};

export const courtScanGuide: ArticleContent = {
  title: "How to Convert a PDF to Black and White for Court Filing",
  description: "Many US courts want scans in black and white at 300 DPI, not color or greyscale. See the difference, convert your PDF and avoid files that are too big.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "Should court filings be scanned in color or black and white?",
    answer: "Several US courts ask for black and white scans at 300 DPI or less, and advise against greyscale or color unless it is needed. A Word document should be saved straight to PDF instead of scanned. Check your own court’s page, because settings and file limits differ.",
  },
  tool: { href: "/pdf/grayscale", label: "Convert a PDF to black and white" },
  comparison: {
    heading: "Color, greyscale or black and white?",
    headers: ["Mode", "Data per dot", "Looks best for", "Weak point"],
    rows: [
      ["Black and white", "1 bit", "Typed text, signatures, line drawings", "Photos become blotches"],
      ["Greyscale", "8 bits", "Photos, shaded tables, faint stamps", "Larger file"],
      ["Color", "24 bits", "Color exhibits and highlighted pages", "Largest file"],
      ["Digital text PDF", "Not a scan", "Anything typed on a computer", "Not possible from paper"],
    ],
    note: "Data per dot is before compression. The real file size depends on the page.",
  },
  related: [
    { href: "/pdf/page-numbers", label: "Number the pages of an exhibit" },
    { href: "/pdf/redact", label: "Hide account numbers and birth dates before filing" },
    { href: "/pdf/split", label: "Split an exhibit that is over the size limit" },
    { href: "/blog/remove-pdf-metadata-author-location", label: "Remove hidden details from a filing" },
  ],
  sections: [
    { heading: "What courts actually say", content: `The bankruptcy court for the Northern District of Texas tells filers to scan at 300 DPI and no higher, in black and white, not greyscale or color. It sets a limit of 25 MB for each PDF and warns that wrong settings can make a file up to 20 times larger. The Northern District of Ohio bankruptcy court gives similar advice, and says greyscale may be needed for documents with shaded boxes.

Other courts have other numbers. Look for a page called "scanning guidelines" or "PDF requirements" on your court’s website. If you cannot find one, the clerk’s office can tell you.` },
    { heading: "Do not scan what you typed", content: `If you wrote the document on a computer, save it as a PDF from the same program. The file is small and sharp, and the text can be searched. Printing it to sign it and then scanning all 30 pages throws all of that away.

If you need an ink signature, check whether your court accepts "/s/" and a typed name from registered e-filers. Otherwise, print and scan only the signature page and put it back into the digital document with the split and merge tools.` },
    { heading: "Black and white is not greyscale", content: `People use the words loosely, and courts do not. In greyscale, each dot can be one of 256 shades. In true black and white, also called bitonal or 1-bit, each dot is either black or white. That is why the file is so much smaller, and why photographs look terrible.

Our tool offers both. "Black and white only" creates a true 1-bit image at 300 DPI. Use the darkness slider while you look at the preview. Faint pencil needs a higher value. A shadow from a book’s spine needs a lower one.` },
    { heading: "Convert an existing color scan", content: `1. Open the PDF in the black and white tool. Up to 50 pages can be converted at a time.
2. Choose "Black and white only" for text pages.
3. Adjust the darkness until thin letters are complete and the background is clean.
4. Convert, then compare the sizes shown on the page.
5. Open the result and check signatures, stamps, seals and page numbers at 100 percent zoom.

If one exhibit is a photograph, convert the text pages and leave the photo in greyscale or color. Split the PDF first, convert the parts and merge them again in the same order.` },
    { heading: "When the file gets bigger", content: `A digital PDF made in Word is already compact. Turning its pages into 300 DPI images can make the file several times larger, and the text can no longer be searched. If your PDF came from a computer and not from a scanner, leave it alone unless the court has told you to remove color.

The tool shows both sizes for this reason. If the new file is larger and nobody asked for black and white, keep the original.` },
    { heading: "Last checks before you file", content: `Remove private details first. Federal civil filings generally show only the last four digits of Social Security and account numbers, only the year of a birth date and only the initials of a minor. Black boxes must remove the text, not just cover it.

Then check the page order, make sure every page is upright, and confirm that no password is set. Keep the color originals. If a stamp or a highlighted line becomes unclear in black and white, you may need to show the original later. This guide covers file preparation and is not legal advice.` },
  ],
  faqs: [
    { question: "Is greyscale the same as black and white?", answer: "No. Greyscale has 256 shades of grey. Black and white scans have only black and only white dots, which makes them much smaller. Courts often ask for the second type." },
    { question: "Can I keep a color exhibit in color?", answer: "Usually, if the color matters. Courts tend to discourage color because of file size, not forbid it. Check your court’s instructions." },
    { question: "Will the text stay searchable?", answer: "No. The tool turns pages into images. If your court requires searchable text, file the digital original or use software that adds an OCR layer." },
    { question: "Should I convert visa documents to black and white?", answer: "Not for the US National Visa Center, which asks for color scans. Always check the rules of the office that receives the file." },
  ],
  sources: [txnbScanning, ohnbScanning, { title: "Rule 5.2, Privacy protection for filings made with the court", publisher: "Cornell Legal Information Institute", url: "https://www.law.cornell.edu/rules/frcp/rule_5.2" }],
};

export const emailPasswordGuide: ArticleContent = {
  title: "How to Password-Protect a PDF Before You Email It (AES-256)",
  description: "Lock a payslip, contract or ID scan with AES-256 before you send it. Choose a password that works, share it safely and know when a portal will refuse it.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I password-protect a PDF for email?",
    answer: "Open the PDF in an encryption tool, set a long password and save a locked copy. Attach that copy, then send the password another way, such as a phone call or text message. Never put both in the same email. Test the file yourself before you send it.",
  },
  tool: { href: "/pdf/protect", label: "Encrypt a PDF with AES-256" },
  comparison: {
    heading: "Ways to send a private PDF",
    headers: ["Method", "Protects the content?", "Easy for the recipient?", "Watch out for"],
    rows: [
      ["Plain attachment", "No", "Yes", "Copies stay in both mailboxes"],
      ["Password-protected PDF", "Yes, with a strong password", "Mostly", "Losing or reusing the password"],
      ["Link to cloud storage", "Depends on the link settings", "Yes", "Links that anyone can open"],
      ["The recipient’s own portal", "Usually the best option", "Yes", "May refuse protected PDFs"],
      ["Zip file with a password", "Depends on the program", "Often not on phones", "Blocked by some mail systems"],
    ],
  },
  related: [
    { href: "/pdf/redact", label: "Remove details the recipient does not need" },
    { href: "/pdf/unlock", label: "Remove a password you know" },
    { href: "/blog/watermark-aadhaar-passport-for-kyc-only", label: "Mark an ID copy with its purpose" },
    { href: "/blog/zero-knowledge-pdf-privacy-cloud-converter-risks", label: "Check whether a PDF site uploads your file" },
  ],
  sections: [
    { heading: "What a password protects, and what it does not", content: `Email is copied more often than people think. Your message sits in your sent folder, in the recipient’s inbox, on several phones and in backups. An encrypted PDF stays unreadable in all of those places for anyone without the password.

It does not protect you from the recipient. Once they open the file, they can print it, take a screenshot or save an unlocked copy. It does not hide the file name or the subject line either, so do not call it "salary-cut-letter-j-smith.pdf".` },
    { heading: "Choose a password people can type", content: `Length beats cleverness. Four or five unrelated words, such as "copper-window-violin-harbor", are hard to guess and easy to read out on the phone. "Pdf@123" and a date of birth are not good choices. Some banks use a birth date as the PDF password. That is easy to explain, not strong.

Use a new password for each person or project. If you use the same one everywhere, anyone who has received one file can open them all. Store it in a password manager. There is no "forgot password" link for a PDF, and we cannot recover it for you.` },
    { heading: "Step by step", content: `1. Finish the document first. Sign it, number the pages and compress it before you lock it.
2. Open the protect tool and choose your PDF.
3. Type the password twice. Decide whether to restrict printing and copying.
4. Download the locked copy. Your original stays unlocked on your device.
5. Open the locked copy, type the password and check the first and last page.
6. Attach the locked copy. Look at the attachment name once more before you press send, because it is easy to send the unlocked original by mistake.` },
    { heading: "Send the password separately", content: `If someone gets into a mailbox, they can read both the file and an email that says "the password is...". So use a second channel: a call, a text message or a chat app you already use with that person.

You can also agree on a password in advance with someone you write to often. A hint in the email can work if only that person can solve it. "The name of the café where we first met" is fine. "Your date of birth" is not, because many people know it.` },
    { heading: "Print and copy restrictions are weak", content: `A PDF can have two kinds of protection. The open password encrypts the content, and with AES-256 and a strong password that is solid. The other kind asks the reader not to allow printing or copying. Reader programs are expected to respect it, but nothing forces them to, and tools exist that ignore it.

So treat restrictions as a polite sign on the door. If somebody must not have certain information, take it out of the document. Redact it, or leave the page out.` },
    { heading: "When not to use a password", content: `Many official portals refuse protected files, because their systems cannot check or display them. The US National Visa Center does not accept them, and neither does the Common App, according to the Scoir help center. Upload an unlocked copy there. The connection to a portal is already encrypted.

Think about the reader as well. An older relative or a busy landlord may give up on a file they cannot open. In that case, a phone call to explain it, or handing over a printout, can be the more secure choice.` },
  ],
  faqs: [
    { question: "Is a password-protected PDF really secure?", answer: "With AES-256 and a long, unique password, the content is very hard to read without the password. With a short or common password, it can be guessed quickly by software." },
    { question: "Can the recipient open it on a phone?", answer: "Usually, yes. Most current PDF readers on phones ask for the password. Very old programs may not support AES-256." },
    { question: "What if I forget the password?", answer: "It cannot be recovered. Go back to your unlocked original and create a new locked copy." },
    { question: "Is the password sent to your server?", answer: "No. The encryption runs in your browser, and neither the file nor the password is uploaded." },
  ],
  sources: [{ title: "PDF encryption", publisher: "QPDF project", url: "https://qpdf.readthedocs.io/en/stable/encryption.html" }, nvcScanning, scoirLimit],
};
