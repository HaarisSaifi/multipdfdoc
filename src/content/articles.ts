import type { ArticleContent } from "@/components/seo/ArticleGuide";

export const compressionArticle: ArticleContent = {
  title: "Compress PDF to 200KB or Portal Limits (USCIS & Passport Guide)",
  description: "Compress a PDF to 200KB, or to the limit your USCIS, CEAC or passport upload really sets, and keep every name, date and stamp in the file readable.",
  published: "2026-09-18",
  updated: "2026-12-24",
  quickAnswer: {
    question: "How do I compress a PDF to 200KB?",
    answer: "Open the PDF in a local compressor, choose the 200KB target and check the result page by page. Text documents usually shrink cleanly. Long color scans may not fit without blurring, so first confirm the real limit: many government portals accept several megabytes, not 200KB.",
  },
  comparison: {
    heading: "PDF size limits: what the portal says and what to do",
    headers: ["Situation", "Limit to aim for", "Best first step"],
    rows: [
      ["NVC / CEAC immigrant visa documents", "4 MB per document", "Keep color, scan at a readable size"],
      ["USCIS online filing", "Shown in your form’s upload field", "Read the field before compressing"],
      ["Portal that states 200KB", "200KB, with a small margin", "Lossless mode, then adaptive mode"],
      ["File already under the limit", "No change needed", "Upload the clear original"],
      ["Long color scan over the limit", "The portal’s own maximum", "Re-scan or split if the rules allow"],
    ],
    note: "The 4 MB figure comes from the State Department’s NVC scanning instructions. Check the page again on the day you upload.",
  },
  tool: { href: "/pdf/compress", label: "Open the local PDF compressor" },
  sections: [
    { heading: "Start with your actual portal, not a search keyword", content: `A search for a 200KB PDF compressor does not establish that your government application requires a 200KB file. Different agencies, forms and attachment fields have different instructions. Keep the upload screen open and write down the permitted file types and maximum size before changing your evidence. If your document already meets those requirements and remains readable, compression may add risk without helping the application.

The Department of State's NVC scanning guidance currently specifies a maximum of 4MB for each document, with PDF preferred and JPEG also accepted. It also calls for color scans and correctly oriented, readable pages. That is not a universal USCIS rule. USCIS requirements should be checked in the instructions for your particular form and account. This guide therefore treats 200KB as a user-selected target, never as an official immigration standard.

Make a working copy of each file. Preserve the original scan separately so you can start again if a compressed copy becomes unclear.` },
    { heading: "Inspect the document before choosing a compression mode", content: `Open the original PDF in a reader and try selecting a sentence. If you can select and copy the words, the document probably contains a digital text layer. If selection does nothing, it may be a photograph or scanned image. Some documents mix both kinds of pages, so inspect more than the cover. A text-based form and a photographed certificate need different treatment even when they have the same file extension.

Look for color-dependent evidence: stamps, annotations, photographs or marks on the reverse of a document. Do not remove color just because a generic compression tutorial recommends grayscale. The NVC workflow, for example, asks for color scans. Also check whether the PDF has fields, links, bookmarks or a digital signature that must remain usable. Turning its pages into images can remove these features. A smaller file is only useful if it still conveys the evidence the receiving portal needs.` },
    { heading: "What the local compressor actually does", content: `MultiPDF Doc first tries QPDF structural compression in WebAssembly. This works on the PDF's internal objects and streams. It is intended to reduce redundant structure without deliberately replacing readable page content with lower-quality images. If structural processing cannot initialize, the tool can try rebuilding an unencrypted PDF with pdf-lib. An already optimized document may not shrink at all; the original bytes are retained when structural compression would make it larger.

In automatic or target mode, a document that still exceeds the selected size can enter an adaptive image process. PDF.js renders pages on a canvas, and those images are placed into a new PDF. JPEG quality and resolution are reduced within a bounded search. This changes the document into image pages; it is not a promise of lossless compression. Selectable text, interactive fields and links can be lost. Choose lossless mode if those features are important, then accept that the size target may remain unmet.` },
    { heading: "Follow a measurable five-step workflow", content: `First, select a local PDF using the file picker or drop area. Second, choose lossless, automatic or target mode. Third, choose a preset or enter a positive whole number of KB. Fourth, wait for processing to finish and read the reported output size. Fifth, download the result and open that specific downloaded file in a separate PDF reader. Do not judge readability only from the size reduction percentage.

The custom target uses 1,024 bytes per KB. A portal may use decimal units or show rounded values. Give yourself a small margin rather than submitting a file that sits exactly at a displayed boundary. When the compressor cannot produce a result below its requested target within its quality limits, it reports failure instead of labeling an oversized file successful. That is a useful stopping point: investigate another approach rather than assuming repeated button presses will overcome the limit.` },
    { heading: "Check readability page by page", content: `Begin with the smallest text in the file: document numbers, dates, amounts and footnotes. Then inspect signatures, raised seals, handwritten corrections and the edges of any barcodes. Zooming in can reveal blocky image artifacts, but also check the ordinary viewing size because that is how a reviewer may first encounter the document. Rotate the output if necessary and confirm that no page was clipped.

Compare the page count and sequence with the original. Look especially for a reverse side, translation attachment or continuation sheet. If you need to assess a barcode, use the receiving agency's instructions or an appropriate reader; visual sharpness alone does not prove that it scans correctly. This tool does not provide an immigration acceptance certificate. If the evidence becomes unclear, return to the original and try a larger target or a better scan. Keep a brief note of which version you finally submitted.` },
    { heading: "If 200KB is impossible, change the input or the requirement", content: `A long color document cannot always fit into a tiny byte budget while staying legible. For example, allocating 200KB across twenty pages leaves roughly ten KB per page before accounting for PDF structure. That may be inadequate for small print and photographs. No compression algorithm can guarantee readable output at every target for every document.

Start by checking whether your portal really requires the smaller target. If it allows several megabytes, use that room to preserve useful detail. If separate attachments are permitted, use the split tool to create complete, logically named sections. Do not split a document when the portal specifically asks for its pages and translation in one file. Re-scan a cropped, well-lit document rather than repeatedly recompressing a blurry copy. Removing accidental blank pages may help, but do not remove stamps, notes or legally relevant material to chase a smaller number.` },
    { heading: "Privacy and document handling during the task", content: `Compression in this tool runs locally. The browser reads your selected file and processes its bytes using JavaScript, WebAssembly and canvas rendering. The compressor does not submit your document to a transcription service. Engine and website assets still need to load, so ordinary network requests may appear without containing the document itself.

On a shared computer, your saved output is a separate privacy consideration. Review the browser's download location, move the document to an appropriate private folder and follow the device owner's deletion policy. Closing a tab is not a secure erasure procedure for files you downloaded. Avoid including passport numbers or case identifiers in screenshots when reporting a software problem. If your organization has a document-handling policy, follow it even when processing is local. Privacy architecture reduces upload exposure; it does not decide every operational or legal requirement for your situation.` },
    { heading: "File names, evidence completeness and final submission", content: `Use a file name that explains its contents without unnecessary sensitive identifiers, such as supporting-document-translation.pdf. A case number in a file name may be acceptable in one workflow and inappropriate in another; use the receiving system's guidance. Avoid names that imply the tool verified the evidence, because it only processed a file you supplied.

Before uploading, reopen the saved file from your download folder. Confirm the file type, size, complete page sequence and orientation. Check that it is not still password-protected when the portal disallows encryption. Save a copy of the upload receipt or confirmation screen when the agency provides one. If the portal rejects the file, distinguish a file-format error from a technical outage or an account problem. Changing image quality will not repair a session timeout or missing required field. Use the agency's support channel for application-specific errors and this site's support for reproducible tool bugs.` },
    { heading: "A practical example and a stopping rule", content: `Suppose a three-page supporting document is 1.8MB and the upload screen permits 4MB. Its text and color stamp are already clear. The lowest-risk workflow is to keep that readable file rather than forcing it under 200KB. Now suppose another portal explicitly limits the attachment to 500KB. Start with structural compression and compare the output size. If the file remains too large, try adaptive mode using 500KB and review every page of the downloaded copy.

If adaptive processing cannot meet the target, do not describe the original as a compliant upload. Re-scan more efficiently or use permitted attachment separation. Stop reducing quality once a name, date or relevant mark becomes hard to read. Your success condition is a complete, readable file within that portal's real requirement, not the largest possible reduction percentage. Retain the original and final copy so a later correction does not depend on reconstructing evidence from a degraded image.` },
  ],
  faqs: [
    { question: "Does USCIS universally require a 200KB PDF?", answer: "No. Follow your specific form and upload field. This preset is a target you choose, not a published universal USCIS requirement." },
    { question: "Does adaptive compression preserve editable fields and text?", answer: "No. It rebuilds pages as images. Use lossless mode when interactive or selectable content must be preserved and verify the output." },
    { question: "What should I do when the target cannot be met?", answer: "Use a larger permitted target, re-scan more efficiently, or split only when the receiving portal allows it. Do not sacrifice evidence readability." },
  ],
  sources: [
    { title: "NVC scanning requirements", publisher: "U.S. Department of State", url: "https://travel.state.gov/content/travel/en/us-visas/immigrate/the-immigrant-visa-process/step-8-scan-collected-documents.html" },
    { title: "Tips for filing forms online (verify your form-specific requirements)", publisher: "USCIS", url: "https://www.uscis.gov/file-online/tips-for-filing-forms-online" },
    { title: "QPDF command-line transformations", publisher: "QPDF project", url: "https://qpdf.readthedocs.io/en/stable/cli.html" },
  ],
};

export const invoiceArticle: ArticleContent = {
  title: "Freelance Invoice Terms & 2026 1099-NEC Guide (Free PDF Maker)",
  description: "Master freelance invoice payment terms (Net 15, Net 30), late fee clauses, accurate subtotal tax calculations, and 2026 IRS 1099-NEC reporting guidelines.",
  published: "2026-09-16",
  updated: "2026-12-24",
  quickAnswer: {
    question: "What payment terms should a freelancer put on an invoice?",
    answer: "Use the terms in your contract. Net 15 or Net 30 is common, and new clients can be asked for a deposit or payment on receipt. Write an actual due date, the accepted payment methods and any agreed late fee, so the client does not have to work anything out.",
  },
  comparison: {
    heading: "Freelance invoice payment terms compared",
    headers: ["Term", "Payment is due", "Works well for", "Watch out for"],
    rows: [
      ["Due on receipt", "As soon as the invoice arrives", "Small jobs, new clients", "Large companies rarely pay this fast"],
      ["Net 15", "15 days after the invoice date", "Regular small-business clients", "State the exact date"],
      ["Net 30", "30 days after the invoice date", "Companies with an accounts team", "Plan your cash for a month’s wait"],
      ["2/10 Net 30", "2% off within 10 days, full in 30", "Clients who can pay early", "You earn less if they use it"],
      ["50% deposit", "Half before work starts", "Projects and first-time clients", "Agree what happens if it is cancelled"],
    ],
    note: "Late fees and deposits depend on your contract and local law.",
  },
  tool: { href: "/invoice", label: "Open the free PDF invoice generator" },
  related: [
    { href: "/invoice", label: "Free PDF invoice generator: itemized lines, tax, discount and Net 30 due dates" },
    { href: "/receipt", label: "Expense record log for receipts you need to keep" },
    { href: "/pdf/protect", label: "Password-protect an invoice PDF before emailing it" },
    { href: "/calc/freelance-tax", label: "Estimate 1099 tax and the hourly rate you need" },
    { href: "/blog/invoice-discount-before-or-after-tax", label: "Apply a discount before or after tax" },
    { href: "/blog/sign-w9-pdf-irs-electronic-signature-rules", label: "Sign the W-9 your client asks for" },
  ],
  sections: [
    { heading: "An invoice records a request for payment", content: `An invoice explains who is requesting payment, what was supplied and how much is due. It is a practical business record. Sending a PDF does not automatically create a binding agreement to new fees, establish the tax treatment of a transaction or prove that the client accepted the work. Start with the agreement you already made, then use the invoice to describe the amount payable under that agreement.

Before drafting, gather the client's correct billing entity, purchase order reference if needed, delivery milestone and agreed payment channel. A useful invoice does not need ornamental language. It needs information an accounts-payable clerk can match to an approved purchase. If your client uses a vendor portal, ask whether uploading the invoice there is required in addition to emailing it. A beautiful PDF that never reaches the right queue can still remain unpaid.` },
    { heading: "Choose dates and terms that match the agreement", content: `Net 15 and Net 30 normally describe a number of days until payment is due, but the agreement should make the start point explicit. Does the clock start at issue, receipt, milestone approval or entry into the customer's portal? Put a concrete calendar due date on the invoice so the recipient does not have to infer it. If the due date differs from a purchase order, resolve that difference before sending.

For a first project, a deposit or agreed milestone schedule may be more manageable than waiting until final delivery for the entire amount. That is a commercial choice, not a guarantee against late payment. Do not add a supposedly statutory monthly penalty because you saw it in a template. Late fees depend on the contract and applicable law. Agree the terms in advance and get qualified advice if you need an enforceable penalty clause for a particular jurisdiction.` },
    { heading: "Describe work so it can be checked", content: `A description such as consulting is easy to type but difficult to reconcile later. Describe the service period or deliverable: for example, website maintenance for September, ten hours at the agreed rate. Keep the wording consistent with the proposal and milestone approval. If expenses are separately reimbursable, list them separately and retain the original supporting evidence.

For hourly work, record quantity and rate. For a fixed project milestone, one unit at the milestone amount is often clearer. The invoice tool preserves long descriptions by wrapping them onto additional lines and pages; it does not silently reduce them to a short prefix. Still read the generated copy because a technically complete description can be unclear to a client. Avoid putting unnecessary personal identifiers or internal credentials into invoice notes. Share sensitive tax information through an appropriate secure channel instead of casually adding it to a widely forwarded PDF.` },
    { heading: "Keep totals consistent with the visible line items", content: `A billing dispute can start with one cent. MultiPDF Doc rounds each line total to two decimal places, calculates the percentage discount on the subtotal, then applies tax to the discounted amount. This is the tool's calculation order, not a ruling about what your local tax authority requires. Check whether your agreement treats particular lines differently before using a single invoice-wide tax rate.

For a simple example, four units at USD 25 produce a USD 100 subtotal. A ten percent discount leaves USD 90. An eight percent tax on that amount adds USD 7.20, giving USD 97.20 due. If your actual transaction uses tax-inclusive pricing, exempt lines, withholding or multiple tax rates, this basic generator is insufficient without adjustments. Do not label a total compliant merely because the arithmetic is correct. The person issuing the invoice remains responsible for choosing the right rate and identifying what is taxable.` },
    { heading: "Use the generator without losing information", content: `Enter the sender and client names, issue date, due date and line descriptions. Select the intended currency; currency codes in the PDF make amounts easier to distinguish when symbols are shared between countries. Add your verified payment instructions and any reference the client requires. Generate the PDF, open it and compare it with the on-screen entries before sending it.

The built-in PDF font supports common Latin text and typography but not every writing system. Unsupported characters produce an error rather than being quietly removed. Use software with an appropriate font when your invoice needs another script. The export supports additional pages so long item lists and payment notes are not pushed below the page edge. If you edit any input after generation, the old download link is cleared; generate a fresh copy so a stale invoice is not accidentally sent with changed totals.` },
    { heading: "Separate invoicing from U.S. information reporting", content: `An invoice and Form 1099-NEC perform different jobs. The invoice asks the customer to pay. A qualifying payer uses an information return to report payments under the applicable rules. The IRS instructions for 2026 state a USD 2,000 threshold for certain reportable payments after 2025. Revenue Procedure 2026-35 raises the figure to USD 2,100 for payments made in 2027. Exceptions and payment methods matter, so check the current instructions for the payer and transaction.

This reporting threshold is not a general tax-free income allowance. Do not assume that receiving no form means revenue can be omitted from your records or return. Keep your billing ledger distinct from the customer's reporting decision. If a customer requests a tax form, confirm the recipient and send it securely. The invoice generator does not prepare information returns, decide entity exemptions or determine your income-tax obligations. Consult a qualified accountant for those questions.` },
    { heading: "Build a record trail that survives corrections", content: `Use a stable invoice reference and keep a record of what each version means. If you discover an error before sending, correct the draft and generate a new copy. If the client already received the invoice, identify the correction clearly rather than sending a different amount under an indistinguishable file name. Tell the client which version replaces the earlier one and keep the correspondence.

Link your records to the work agreement, approval, invoice, payment and any later refund or adjustment. You do not need an elaborate database to begin: a carefully maintained ledger and organized folder may be enough for a small practice. Your record-retention policy should follow the relevant authority and your business circumstances. IRS retention periods vary; seven years is not a universal invoice requirement. Use the linked IRS retention guidance rather than treating a generic number in an online template as a rule for every record.` },
    { heading: "Follow up with information the client can act on", content: `When payment is late, first check whether the invoice reached the right person and passed the client's submission requirements. Refer to the invoice number, due date and amount. Include a copy or approved portal reference so the recipient can locate the record quickly. A concise reminder is more useful than an accusation based on an assumed motive.

If there is a dispute, ask which line or milestone is being questioned. Compare it with the agreement and delivery evidence before revising the amount. Keep a written record of any new arrangement, such as partial payment or an extended due date. Do not change historical records to pretend payment happened earlier. The tool records entries you supply; it does not collect payments, reconcile a bank feed or validate the client's identity. For a recurring business with many invoices, a bookkeeping system may be a better fit than repeatedly maintaining separate PDFs.` },
    { heading: "A final quality check before you send", content: `Read the recipient name and email first; those simple fields often determine whether the invoice is processed promptly. Confirm the currency, quantities, rates, discount, tax and total. Check the date order and agreed payment deadline. Copy account or payment details from a trusted source and verify them carefully, especially after a change. Never rely on sample bank details from a template.

Open every page of the output and inspect long descriptions and notes. Ensure the reference is unique within your own records. Save the issued invoice in a private folder and record how and when you sent it. The generator processes invoice data locally and does not upload it to the website's contact or OCR services. However, sending the downloaded document to a client is a separate disclosure you control. Use a suitable communication channel and avoid attaching unrelated files from the same download folder.` },
  ],
  faqs: [
    { question: "What are standard freelance invoice payment terms (Net 15 vs Net 30)?", answer: "Freelancers commonly use Net 15 (payment due in 15 days) or Net 30 (payment due in 30 days). Specifying exact calendar due dates on your invoice eliminates ambiguity and prevents payment delays." },
    { question: "Can I edit and generate PDF invoices online for free without watermarks?", answer: "Yes. MultiPDF Doc provides an unlimited, client-side PDF invoice editor. You can customize line items, calculate taxes, set freelance payment terms, and download clean vector PDF invoices without watermarks or user accounts." },
    { question: "Does this template make an invoice legally binding?", answer: "No template can guarantee enforceability. Your agreement, transaction and applicable law determine payment rights and any late fee." },
    { question: "Is the 1099-NEC threshold a tax-free allowance?", answer: "No. An information-reporting threshold does not decide whether income is taxable. Check current IRS instructions and consult an accountant." },
    { question: "Can I export long item lists?", answer: "Yes. Text wraps and additional PDF pages are created as needed. Verify each page before issuing the invoice." },
  ],
  sources: [
    { title: "Forms 1099-MISC and 1099-NEC instructions", publisher: "IRS", url: "https://www.irs.gov/instructions/i1099mec" },
    { title: "Revenue Procedure 2026-35, 2027 inflation adjustments", publisher: "IRS", url: "https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" },
    { title: "How long should I keep records?", publisher: "IRS", url: "https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" },
    { title: "PDF creation and font APIs", publisher: "pdf-lib project", url: "https://pdf-lib.js.org/" },
  ],
};

export const gpaArticle: ArticleContent = {
  title: "Preliminary GPA vs. Cumulative & Weighted GPA (Free Calculator)",
  description: "What preliminary GPA means, how cumulative and weighted GPA differ, and how colleges read 6th and 7th semester transcripts. Includes a free calculator.",
  published: "2026-09-14",
  updated: "2026-12-17",
  quickAnswer: {
    question: "What is a preliminary GPA?",
    answer: "A preliminary GPA is an interim cumulative grade point average calculated before high school graduation, usually after junior year (six semesters) or the first senior semester (seven semesters). Colleges use it for early action and regular admission decisions, later verifying it against your final graduation transcript.",
    note: "Terminology varies by school district (also called mid-year or interim GPA). Admission offers based on preliminary GPAs are conditional upon maintaining satisfactory senior grades.",
  },
  tool: { href: "/calc/gpa#preliminary", label: "Calculate your 6th vs 7th semester preliminary GPA" },
  comparison: {
    heading: "Cumulative GPA vs. weighted GPA vs. preliminary GPA",
    intro: "These terms describe different things: weighted and unweighted describe the scale, while cumulative, semester and preliminary describe which terms are included. That is why a single GPA can be cumulative and weighted at the same time.",
    headers: ["GPA type", "What it measures", "Typical scale", "Example"],
    rows: [
      ["Unweighted GPA", "Grades only; an A earns the same points in any course level", "0–4.0", "A in AP Calculus = 4.0"],
      ["Weighted GPA", "Grades plus a school-defined course-level bonus (often +0.5 Honors, +1.0 AP/IB)", "Often 0–5.0", "A in AP Calculus = 5.0"],
      ["Cumulative GPA", "All completed terms combined; can be weighted or unweighted", "Same as the scale used", "3.67 across six semesters"],
      ["Semester (term) GPA", "One term only", "Same as the scale used", "3.80 for junior spring"],
      ["Preliminary GPA", "Cumulative GPA before graduation, usually after the 6th or 7th semester", "Weighted, unweighted or both", "3.66 after seven semesters"],
    ],
    note: "Bonus values and scales are school policies. Use the definitions printed on your transcript or school profile.",
  },
  related: [
    { href: "/calc/gpa", label: "Calculate weighted and unweighted GPA from your course list" },
    { href: "/calc/final-grade", label: "Find the final exam score needed for a senior-year course grade" },
    { href: "/pdf/college-application-binder", label: "Bundle a resume, essay drafts or scanned records into one application PDF" },
    { href: "/image/portal-resizer", label: "Resize an application photo or signature to a portal KB limit" },
  ],
  sections: [
    { heading: "What is a preliminary GPA? Meaning, timing and a worked example", content: `A preliminary GPA is an interim cumulative grade point average calculated before all high school graduation requirements are complete. Many schools compute it at the end of junior year, after six semesters, or after the first semester of senior year, after seven semesters. It is the figure that usually appears on the transcript a counselor sends with early and regular college applications, because final senior-spring grades do not exist yet when those decisions are made.

The calculation itself is ordinary: it includes the courses and credits completed up to the reporting date, while current senior courses are listed as in progress. Suppose a student has 99 unweighted quality points over 27 credits after six semesters. The sixth-semester preliminary GPA is 99 / 27 = 3.67. If the first senior semester adds 5 credits worth 18 quality points, the seventh-semester figure becomes 117 / 32 = 3.66. The two numbers differ only because more courses are now included, not because a different formula is used.

Terminology is not standardized nationally. Some districts call the same figure a mid-year, interim or seventh-semester GPA, and some print both a weighted and an unweighted preliminary GPA. Read the label on your own transcript and ask your counselor which terms are included. Admission offers based on a preliminary GPA are normally conditional: colleges later request a final transcript, so a significant senior-year decline can still matter after you are admitted.` },
    { heading: "Cumulative GPA vs. weighted GPA: what is the difference?", content: `Cumulative and weighted are not opposites, so "cumulative vs. weighted" compares two different properties. Cumulative describes time: it averages every completed term so far instead of a single semester. Weighted describes the scale: it adds school-defined extra points for course level. A cumulative GPA can therefore be weighted, unweighted, or printed both ways side by side, and a weighted GPA can be either cumulative or for one semester.

An unweighted cumulative GPA measures your overall average on a 4.0 maximum scale, treating an A in an advanced course identically to an A in a standard course. A weighted cumulative GPA adds extra points for certain levels, commonly +0.5 for Honors and +1.0 for AP, IB or dual-enrollment courses, though policies differ. Take a student with an A in AP Chemistry and a B in regular English, both one credit. The cumulative unweighted GPA is (4.0 + 3.0) / 2 = 3.50; the cumulative weighted GPA under this policy is (5.0 + 3.0) / 2 = 4.00. Same transcript, same terms, two correct numbers.

So is a weighted GPA the same as a cumulative GPA? Only when your school's headline cumulative figure happens to use weighting. When an application asks for your cumulative GPA, report the exact figure printed on your official transcript and state its scale, rather than converting it yourself. If the form has separate weighted and unweighted fields, copy each from the transcript.` },
    { heading: "Two GPAs answer different questions", content: `An unweighted GPA describes grades using one scale, usually with a maximum of four points per course. A weighted GPA adds a school-defined allowance for certain course levels. The weighted number therefore combines grades with a particular weighting policy. It is not directly comparable with every other school's reported GPA, even when two transcripts both show a number above four.

Start with your actual transcript and school profile. Find the grade-point values, course credits, rules for Honors or AP/IB courses, and treatment of repeated or failed courses. Some schools use plus/minus grades; others do not. Some report separate academic and overall GPAs. This calculator uses a clearly stated example model, so it can help explain your courses without replacing your school's official calculation. Its output is a planning estimate, not a transcript correction or an admission decision.` },
    { heading: "Why subtracting one point does not work", content: `You cannot recover an unweighted GPA just by subtracting one from a weighted total. The difference depends on how many eligible courses received a bonus and on their credits. Two students can have the same weighted number while having different unweighted grades. A transcript with many advanced classes and several B grades can resemble a transcript with fewer advanced classes and mostly A grades when you look only at the final weighted average.

The reliable input is the course list, not the summary number. Enter each grade, credit value and level so the calculator can separate ordinary grade points from its selected bonuses. If you know only a school's final weighted GPA, ask for the transcript or calculation breakdown. Do not manufacture a supposedly exact conversion to impress an admissions office. When an application asks for the GPA on your transcript, follow that application's reporting instructions rather than substituting an estimate from an online calculator.` },
    { heading: "Calculate the unweighted average with credits", content: `For each course, multiply the grade-point value by its credits. Add those products and divide by the total included credits. In the tool's example scale, an A is 4.0 and a B is 3.0. An A in a one-credit course plus a B in a half-credit course gives 4.0 plus 1.5 quality points over 1.5 credits, or approximately 3.67. Averaging the two letter-grade numbers alone would instead give 3.50 and ignore the different course sizes.

Use the credit units your school actually assigns. Do not assume a year-long course, semester course and short module all count equally. Zero-credit entries are excluded by this calculator, and an empty total produces a zero display rather than division by zero. That display does not mean an institution has awarded a zero GPA; it means the calculator has no included credits. Check your input rows before interpreting it.` },
    { heading: "The example weighting policy used here", content: `MultiPDF Doc uses a bonus of 0.5 for Honors and 1.0 for AP/IB courses with a passing grade. Ordinary courses receive no bonus. A failing grade receives zero points and no advanced-course bonus in this model. These are explicit calculation assumptions, not a universal U.S. standard. Your school may use different values, exclude a particular course or apply its own repeat policy.

Imagine two equal-credit A courses, one regular and one AP. The unweighted result is 4.0. Under this model, the weighted result is the average of 4.0 and 5.0, or 4.5. Replacing the AP A with a B changes that course to 3.0 unweighted and 4.0 weighted. Both averages change, but not in the same way as a blanket subtraction rule would suggest. Work through a small example like this before entering a complete transcript so you can spot a mismatch with your school's rules.` },
    { heading: "UC has a separate calculation, not a generic 5.0 conversion", content: `The University of California publishes its own GPA requirements and calculation method for first-year applicants. The method uses relevant A–G coursework from a specified period and limits the extra honors points used in its capped calculation. UC also distinguishes minimum eligibility requirements from the broader application review. Use UC's official instructions for the relevant applicant category, including residency and course eligibility.

This site's generic course model does not implement all UC inclusion and honors-cap rules. Do not rename its weighted result as your UC capped GPA. Read the linked admissions page, identify which transcript entries qualify, and calculate according to that method. If a summer course, nonresident Honors course or repeated grade is unclear, ask UC or your counselor rather than guessing. A comparison is useful only when the same courses and rules are being compared. Different calculations can legitimately give different numbers for the same transcript.` },
    { heading: "GPA ranges are not promises or universal cutoffs", content: `A number on a college's student-profile page may describe admitted students, enrolled students or a particular cohort. It may use a weighted scale that is different from your school's. Do not treat that number as a guaranteed acceptance line. A minimum eligibility threshold is also different from a typical admitted-student range. The meaning matters before the number does.

MultiPDF Doc does not assign chances of admission or claim that a certain GPA qualifies you for a group of ranked universities. A useful comparison begins with the institution's current instructions and a clear description of the statistic. Record the year, student group and scale if you are gathering information for planning. Your course access, application requirements and other review factors may also matter. Discuss your course choices and goals with a school counselor who can interpret them in context rather than treating a single online score as a verdict.` },
    { heading: "How to enter courses without introducing avoidable mistakes", content: `Prepare a small table from your transcript before entering values. Include course name, grade, credits and the level your school recognizes. Check that you are not entering both a semester grade and the final year grade for the same work unless your school's method counts both. Use the displayed plus/minus mapping deliberately; for example, this tool assigns an A-minus 3.7 points rather than rounding it to an A.

After entering the courses, check the total credits and a few line calculations manually. Change one course temporarily and observe how the result moves, then restore it. That is a quick way to confirm whether an accidentally entered credit value is dominating the average. Remove a row only when you intend to exclude the course. Keep your original transcript separate so an exploratory calculation does not become the only record of the grades you meant to enter.` },
    { heading: "Planning a final exam without overpromising a study result", content: `A GPA estimate can help you understand the effect of a future course grade, but it does not tell you how many hours of studying will produce that grade. For a course with a final exam, use the final-grade calculator separately to model the syllabus's exam weight. Enter the current grade and the grade you want, then check whether the required exam percentage is mathematically attainable.

For example, a required exam score above one hundred means the stated target cannot be reached under a standard hundred-point exam model without some additional rule. It is a signal to check grading assumptions or ask the instructor, not a suggestion to expect an automatic curve. Course GPA points are assigned after the course grade is determined. Keep these two calculations distinct: one models the course's scoring rule, while the other averages completed or hypothetical course results using credits.` },
    { heading: "Keep estimates private and report official values accurately", content: `The calculator operates locally and does not need your name, student ID or a copy of your transcript. Course names are optional context for your own use. Avoid entering personal identifiers into a calculator when they do not improve the result. On a shared device, remember that a screenshot or saved file can remain accessible even though the calculation happened in browser memory.

When submitting an application, use the institution's stated reporting instructions. If it asks you to enter the GPA and scale exactly as shown on your transcript, do that. If it asks for a separate calculation, use its prescribed course list and policy. This tool can illustrate arithmetic and support planning, but it cannot certify an official school record. If you find a discrepancy, compare the underlying rows and rules first. A difference may reflect a legitimate policy distinction rather than a mistake by your school or the calculator.` },
  ],
  faqs: [
    { question: "What is a preliminary GPA?", answer: "A preliminary GPA is an interim cumulative grade point average calculated before high school is finished, usually after junior year (six semesters) or the first senior semester (seven semesters). Schools report it on transcripts sent to colleges, which later confirm it against your final GPA." },
    { question: "Do colleges care about your preliminary GPA?", answer: "Yes. College admissions officers rely heavily on preliminary GPAs (especially 6th semester junior-year and 7th semester mid-year transcripts) for Early Action, Early Decision, and Regular Decision cutoffs because final senior-year spring grades do not exist when admission decisions are released." },
    { question: "Can a college rescind your acceptance based on preliminary vs final GPA?", answer: "Yes. Nearly all college admission offers are conditional. If your final senior GPA drops significantly below your preliminary GPA (especially dropping by 0.3+ points or receiving D/F grades due to senioritis), universities can issue academic warnings, revoke financial aid, or rescind the admission offer." },
    { question: "What does preliminary GPA mean on a high school transcript?", answer: "It labels the cumulative GPA through the most recent completed term, before graduation. Courses you are currently taking are shown as in progress and are not yet included. Some schools call the same figure a mid-year or seventh-semester GPA." },
    { question: "Is a preliminary GPA weighted or unweighted?", answer: "Either, depending on the school. A preliminary GPA describes timing (calculated before graduation), not the scale. Many transcripts print both a weighted and an unweighted preliminary GPA; report the one an application asks for, exactly as printed." },
    { question: "What is the difference between cumulative and weighted GPA?", answer: "Cumulative describes which terms are included (all completed terms), while weighted describes the scale (extra points for Honors, AP or IB). They are not alternatives: a cumulative GPA can be weighted or unweighted, and many transcripts show both." },
    { question: "Is cumulative GPA weighted or unweighted?", answer: "A cumulative GPA can be either weighted or unweighted, and most high schools report both numbers. An unweighted cumulative GPA measures grades across all terms on a standard 4.0 scale, while a weighted cumulative GPA adds extra points for Honors, AP, and IB courses." },
    { question: "Can I convert a single weighted GPA exactly?", answer: "No. You need course grades, credits and the weighting policy; the summary number alone does not contain that information." },
    { question: "Does this calculator calculate UC capped GPA?", answer: "No. Use UC's official instructions for eligible courses, time periods and the honors-point cap." },
    { question: "Does a high GPA guarantee admission?", answer: "No. The calculator does not estimate acceptance probabilities or provide institutional admissions cutoffs." },
  ],
  sources: [
    { title: "First-year GPA requirement and calculation", publisher: "University of California Admissions", url: "https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/gpa-requirement.html" },
    { title: "First-year admission requirements", publisher: "University of California Admissions", url: "https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/" },
  ],
};

export const privacyArticle: ArticleContent = {
  title: "Local PDF Tools vs Cloud Uploads: Check Where Files Go",
  description: "Does a PDF site upload your file? Learn what stays on your device, how to check it yourself in the Network tab, and what local tools cannot protect.",
  published: "2026-09-12",
  updated: "2026-12-24",
  quickAnswer: {
    question: "How can I tell if a PDF tool uploads my file?",
    answer: "Open your browser’s developer tools, choose the Network tab and process a test PDF. If a request sends data about the size of your file, the tool uploads it. If you only see the site loading its own code, the work is happening on your device.",
  },
  comparison: {
    heading: "Local PDF tools and upload-based converters compared",
    headers: ["Question", "Local browser tool", "Upload-based converter"],
    rows: [
      ["Where is the file processed?", "On your device", "On the provider’s server"],
      ["Who can hold a copy?", "You, plus your own backups", "You and the provider, under its policy"],
      ["Does it need the network?", "To load the tool’s code", "To send and return your file"],
      ["What limits the file size?", "Your device’s memory", "The provider’s plan"],
      ["What should you still check?", "Browser extensions, shared computers", "Retention, deletion and subcontractors"],
    ],
  },
  related: [
    { href: "/pdf/redact", label: "Remove private details from a PDF on your device" },
    { href: "/pdf/sign", label: "Sign a contract without uploading it" },
    { href: "/pdf/protect", label: "Add a password to a PDF locally" },
    { href: "/blog/redact-pdf-black-box-not-enough", label: "Why a black box does not hide text in a PDF" },
  ],
  tool: { href: "/pdf/merge", label: "Try the local PDF merger" },
  sections: [
    { heading: "Ask where the document bytes go", content: `The useful privacy question for a PDF tool is concrete: does it send the selected document to another system for processing? An upload-based converter receives file contents at a server. A local converter reads the file into the browser and performs its document operations on the device. Both can have legitimate uses, but they create different data-handling obligations and exposures.

MultiPDF Doc's core tools use local JavaScript, WebAssembly and canvas processing. Selecting a file for merging, splitting, compressing, numbering, organizing, encryption or image conversion does not call a document-upload API. Local text extraction also works on the device. The static release also recognizes printed English scans locally using Tesseract.js, with no cloud transcription endpoint. Describing these boundaries accurately is more useful than declaring that a whole website can never transmit any data under any circumstances.` },
    { heading: "Local processing and zero-knowledge are different claims", content: `Zero-knowledge has specific meanings in cryptography and is also used in marketing for services designed so an operator cannot access protected content. This site does not claim a formal zero-knowledge protocol or an independent cryptographic audit of the complete application. Its core document-processing boundary is simpler: file bytes are processed in the browser instead of being uploaded for conversion.

That reduces the need to entrust a remote converter with the document. It does not establish that your browser, operating system, extensions or downloaded files are secure. Malicious code on an endpoint can undermine a local workflow, and a future software change could alter the application's behavior. Evaluate the actual operation and current code rather than treating a label as a certification. Our public source and reproducible tests are evidence you can inspect, with the practical limits described in the editorial policy.` },
    { heading: "Network activity is not automatically a document upload", content: `Loading the website requires network requests for pages and application assets. PDF and OCR engines may also load workers, WebAssembly binaries or language files when first needed. A resource request can reveal ordinary connection information to its server, such as an IP address, browser headers and request time, without carrying your selected document. Fonts or advertising resources create separate privacy considerations.

This distinction matters when reviewing a network log. A GET request for an engine file is not the same as a POST body containing a PDF. At the same time, do not assume that checking only POST requests proves every possible channel is safe: file data could in principle appear in a query, another request method or a WebSocket message. A careful check looks at request destinations and payloads across the operation. The goal is to identify document transmission, not to confuse normal application downloads with conversion uploads.` },
    { heading: "A reproducible local-processing check", content: `Use a synthetic document for testing rather than a sensitive contract. Open the relevant tool, open your browser's developer tools and select the Network panel. Clear the existing log, preserve new entries, then select the test files and complete the operation. For a merger, select at least two PDFs and wait for a generated download. Inspect requests that appear during selection and processing, not just the initial page load.

Look for outgoing bodies or URLs containing the document's test marker. Note any engine downloads separately. You can also examine the public source for fetch calls, file-reading paths and the local libraries used by that route. A successful single test does not prove all versions and inputs have identical behavior, but it is stronger evidence than a badge alone. Record the date, deployed version and tool you tested so another person can reproduce your observation.` },
    { heading: "Encrypted transport does not hide files from the recipient", content: `A reputable upload service may use HTTPS, which protects traffic between your browser and the service against ordinary network interception. That does not mean the receiving server cannot read the document. If the server must convert an unencrypted PDF, it generally needs access to the contents. The provider's retention practices, access controls and subprocessors therefore matter alongside transport encryption.

Do not infer that all cloud converters store files permanently or all use the same deletion window. Read the current provider policy and any contract relevant to your organization. For sensitive work, consider the purpose of the upload and whether a suitable local tool can perform the operation instead. For workflows that genuinely require cloud processing, evaluate that provider's documented controls. This guide does not rank unnamed providers, invent breach statistics or claim that HTTPS itself makes every document workflow acceptable.` },
    { heading: "Check OCR downloads separately from document transmission", content: `A scanned page needs recognition software and language data, while a digital PDF may already contain selectable text. MultiPDF Doc loads the PDF.js worker, Tesseract.js worker, compatible WebAssembly resources and English model files from its own website. Those requests retrieve software assets. They are different from transmitting the selected PDF, its text or the password entered in a tool.

You can verify the boundary with a safe sample rather than a confidential original. Open the browser's network panel, select a short scan and start extraction. Observe which resources are requested and whether any request sends the selected document as a body. The static release offers no Cloud OCR or upload API. Browser extensions, compromised devices and actions you take after downloading an output are separate risks; a local-processing design does not make them disappear.

Language files may be cached by the OCR library in browser storage to reduce repeat downloads. The application does not intentionally cache your selected document or transcript there. A warm cache can help the next scan start sooner, but cache eviction, private browsing or a cleared browser profile can require another download. Loading only the homepage does not download every recognition resource and therefore does not establish that OCR will work offline.

Printed English is the supported local OCR model. Blurred scans, handwriting, stamps, multiple columns and mixed-language pages can produce omissions or mistakes. Keep the original and check amounts, dates, names and row relationships. For a mixed page with selectable text plus a scan, the full-page OCR option can recognize the image but may also misread text that was already digital. Choose the mode deliberately and compare the results.

The practical privacy advantage is a smaller data-sharing boundary, not an absolute security certificate. Hosting providers still see ordinary requests for page and engine files. Contacting support through your email application shares the message you choose to send with your mail provider and the receiving mailbox. Avoid including private document contents in feedback.`, },
    { heading: "What happens to generated files and browser memory", content: `Core tools create an output file in browser memory and expose a temporary download link. When you save the file, it becomes an ordinary file on your device. This site's download links are released when replaced or when leaving the tool, but releasing a link is not the same as securely erasing physical memory or deleting a file from your download folder.

Follow your own storage policy after processing. Move useful outputs to a suitable folder, remove unwanted copies and consider whether automatic backup software synchronizes that folder to another service. A local converter can keep document contents away from its own server while your device's cloud backup still uploads the saved result later. On a shared computer, closing the browser tab is insufficient to handle all copies. Think about the full workflow from source file to final storage, not just the conversion button.` },
    { heading: "Local tools do not automatically certify compliance", content: `Your organization may require approved software, controlled endpoints, access restrictions, audit records or specific contracts for regulated information. Local processing can reduce external disclosure, but it does not alone establish compliance with every legal or contractual obligation. MultiPDF Doc is not a HIPAA, GDPR or NDA compliance certifier and does not offer a blanket guarantee against leaks.

If you work with patient records, employment information or commercially confidential material, follow the policy set by your organization and obtain appropriate guidance. A file may need to remain in an approved environment even if another tool is technically able to process it locally. Use synthetic documents for tool evaluation and avoid sensitive screenshots when requesting help. Separating the tool's actual behavior from institutional approval makes it easier to choose a workflow responsibly without overstating what a free browser utility can verify.` },
    { heading: "A short decision process for everyday tasks", content: `Identify the operation you need: combine files, extract pages, reduce size, encrypt or recognize text. If a local tool covers it and your device can handle the document, inspect that route's behavior and output. Check resource limits before running a very large image task. Keep the original, and review the generated copy for missing pages or altered content before relying on it.

If you need a cloud-only capability, decide whether the document is appropriate for the provider before selecting the service. Read its terms, avoid unnecessary identifiers and verify any organization-specific approval. Treat support contact as a separate transmission: a message submitted to the contact form is sent to the site's email provider. Report bugs using a tool name, browser version and steps rather than attaching private documents. The practical benefit of this process is clarity about each disclosure you choose, including the ones that happen after the PDF tool has finished.` },
  ],
  faqs: [
    { question: "Is local processing a formal zero-knowledge proof?", answer: "No. This site describes where core document bytes are processed; it does not claim a formal zero-knowledge protocol or independent security certification." },
    { question: "Does visiting the site create no network requests?", answer: "No. Pages, engine assets and possibly fonts or enabled advertising use network requests. Those are distinct from uploading your selected document." },
    { question: "Does closing the tab delete my saved PDF?", answer: "No. Downloaded files remain on your device until you remove them, and device backups may retain other copies." },
  ],
  sources: [
    { title: "WebAssembly security model", publisher: "WebAssembly project", url: "https://webassembly.org/docs/security/" },
    { title: "Network activity inspection", publisher: "Chrome for Developers", url: "https://developer.chrome.com/docs/devtools/network/" },
    { title: "Tesseract.js local installation", publisher: "Tesseract.js maintainers", url: "https://github.com/naptha/tesseract.js/blob/master/docs/local-installation.md" },
    { title: "QPDF encryption documentation", publisher: "QPDF project", url: "https://qpdf.readthedocs.io/en/stable/encryption.html" },
  ],
};

export const signatureArticle: ArticleContent = {
  title: "Resize Signature & Photo to 100KB, 80KB or 50KB (Exam Portals)",
  description: "Resize a signature or passport photo to fit 100KB, 80KB, 50KB or 20KB portal limits. Clear paper shadows and keep the pixel size the form asks for.",
  published: "2026-11-13",
  updated: "2026-12-24",
  quickAnswer: {
    question: "How do I resize a signature to maximum 100KB or 50KB for online portals?",
    answer: "Photograph your signature on white paper in daylight and crop it to the shape the portal asks for, such as 300×100 pixels. Whiten the background, set the maximum to 100KB or 50KB and compress. The tool keeps the pixel size and picks the best quality that fits.",
    note: "Never shrink pixel dimensions below portal minimums just to reduce file size, as automated validators reject altered aspect ratios.",
  },
  tool: { href: "/image/portal-resizer", label: "Open the 100KB/50KB Signature & Photo Resizer" },
  comparison: {
    heading: "Government & Exam Portal Photo / Signature Size Standards",
    intro: "Portals check the file type, pixel size and KB separately, so an image can pass one rule and fail another.",
    headers: ["Portal / Exam Category", "Photo KB Cap", "Signature KB Cap", "Required Dimension Standard"],
    rows: [
      ["U.S. visa (DS-160)", "Up to 240 KB", "Not requested as an image", "600×600 to 1200×1200 px, square"],
      ["GATE 2027", "Up to 600 KB", "Up to 300 KB", "Photo: 200×260 to 530×690 px; Sign: 250×80 to 580×180 px"],
      ["SSC CGL 2026", "Live photo in the form", "10 KB – 20 KB", "Signature size is given in cm in the notice"],
      ["IBPS 2026", "20 KB – 50 KB", "10 KB – 20 KB", "Photo: 200×230 px; Sign: 140×60 px (preferred)"],
    ],
    note: "U.S. visa and GATE values were checked against official documents; SSC and IBPS values come from published summaries of the 2026 notices. Your current notification always wins.",
  },
  related: [
    { href: "/image/portal-resizer", label: "Resize photos & signatures under 20KB, 50KB, or 100KB" },
    { href: "/blog/increase-signature-photo-size-kb", label: "File too small? Increase the KB without padding" },
    { href: "/pdf/compress", label: "Compress application PDF packets to 200KB or 100KB" },
    { href: "/pdf/college-application-binder", label: "Bundle transcripts, recommendation letters & essays into one PDF" },
  ],
  sections: [
    {
      heading: "Why government portals reject photo and signature uploads",
      content: `Automated application portals validate uploads using server-side image processing libraries (such as ImageMagick or libjpeg). When you click submit, the system checks three independent invariants: file container format (strictly JPEG/JPG), exact pixel dimensions (or strict aspect ratio), and total file size in bytes.

Passing two rules while failing the third results in an immediate rejection error. For example, a crisp signature photograph taken on a modern smartphone often has 4000×3000 pixels and a file size of 3.8 megabytes—far exceeding typical 20 KB, 50 KB, or 100 KB portal limits. Conversely, if a candidate forcefully downsizes an image in basic paint software, the pixel dimensions may shrink to 80×30, which triggers an automated 'Image resolution too low' or 'Unacceptable aspect ratio' error.

To pass these checks, meet all three rules at once: maintain the official pixel dimensions, whiten the paper background so the file compresses efficiently, and use an adaptive compression loop that optimizes the JPEG quantization tables rather than degrading the image geometry.`
    },
    {
      heading: "How smartphone camera shadows ruin signature compression",
      content: `When you photograph a handwritten signature on paper, ambient room light or the shadow of your hand and phone creates an uneven gray gradient across the background. To the human eye, the ink looks legible. But to a JPEG compression algorithm, continuous subtle variations in lighting represent high-entropy data that cannot be compressed easily.

The discrete cosine transform (DCT) used in JPEG compression treats paper shadows, grain, and lighting gradients as complex frequencies. A shadowed photo of a signature might take 280 KB even at low quality settings. If you force the quality down to reach 20 KB or 50 KB without clearing the background, the ink strokes become artifact-ridden, pixelated, and unreadable.

The solution is background whitening via threshold segmentation. MultiPDF Doc's portal resizer analyzes the luminance of non-ink pixels. By adjusting the threshold slider, slightly gray paper pixels are mapped to pure white (#FFFFFF). Pure white areas compress to almost zero bytes in JPEG, allowing the algorithm to allocate the entire kilobyte budget to the dark ink strokes, keeping the signature needle-sharp.`
    },
    {
      heading: "The mathematics of adaptive binary search compression",
      content: `Most basic photo tools offer an arbitrary quality slider from 1 to 100. Users are forced into frustrating trial-and-error: guessing quality 60, saving the file, finding it is 54 KB (rejected by a 50 KB cap), lowering quality to 40, finding it is 18 KB (blurry), and repeating.

MultiPDF Doc eliminates manual guesswork through an automated binary search over the JPEG quality space Q in [0.05, 0.98]. The algorithm renders the exact crop onto an HTML5 canvas at target pixel dimensions. In step 1, it tests the midpoint quality Q=0.51. If the generated blob size is less than or equal to the target byte cap, the lower bound is updated; otherwise, the upper bound is reduced.

Within nine iterations, the algorithm narrows the quality setting to within 0.1% accuracy. The output is the highest possible visual fidelity that mathematically fits beneath the 20 KB, 50 KB, or 100 KB ceiling. If an image physically cannot fit within the byte limit at minimum acceptable quality, the tool alerts you with an explicit message rather than silently destroying the pixel dimensions.`
    },
    {
      heading: "Step-by-step instructions: from paper signature to verified upload",
      content: `Follow this 5-step procedure to prepare a portal signature:

1. Sign with black or dark blue ink on clean, unruled white paper. Avoid textured or colored paper.
2. Photograph the signature from directly above under good daylight, ensuring your hand does not cast a sharp shadow across the writing.
3. Open MultiPDF Doc's Signature Resizer (https://multipdfdoc.com/image/portal-resizer) and select the Signature tab. Choose the 300×100 px or 3.5×1.5 cm preset according to your examination notice.
4. Keep 'Whiten paper background' turned on. Adjust the threshold slider until the background is pure paper-white and the ink remains crisp.
5. Select your target cap (100 KB, 50 KB, or 20 KB) and click 'Resize & Compress'. Download your output and inspect the result before final submission.`
    },
    {
      heading: "Biometric privacy and client-side processing security",
      content: `Handwritten signatures and passport facial photographs are legally binding biometric identifiers. Uploading them to random online conversion servers poses severe identity theft risks. Many free utility sites retain uploaded files in temporary cloud storage buckets, where they are vulnerable to scraping or breach.

MultiPDF Doc processes all image decoding, cropping, threshold filtering, and JPEG encoding 100% inside your browser's sandboxed Canvas API. Zero document bytes are transmitted to any remote server. Furthermore, the HTML5 canvas re-encoding process automatically strips all EXIF metadata—including GPS geolocation, smartphone camera model, and timestamp data—protecting your personal privacy when submitting official documents.`
    }
  ],
  faqs: [
    { question: "How do I make my signature file size maximum 100KB or 50KB?", answer: "Open MultiPDF Doc's Portal Resizer, select Signature mode, enable background whitening, pick the 100KB or 50KB target cap, and click Resize & Compress. The in-browser binary search engine locks the file strictly under the cap." },
    { question: "Why do government portals reject photos that are under the KB limit?", answer: "Portals validate pixel dimensions and aspect ratios alongside file size. If an image is 45 KB but has a 4:3 ratio instead of a required 3.5×4.5 cm portrait ratio, automated validator scripts reject the upload." },
    { question: "How do I remove the gray shadow behind my signature photo?", answer: "Enable the 'Whiten paper background' option in our tool. The threshold slider turns paper grain and shadows pure white (#FFFFFF), drastically reducing file size while leaving ink lines sharp." },
    { question: "Is my signature uploaded to any server?", answer: "No. All canvas rendering and compression happen 100% locally in your browser. No files or signatures are ever uploaded to any server." },
    { question: "Can I resize a signature to 10KB to 20KB for SSC or UPSC exams?", answer: "Yes. Choose Signature mode, select the 300×100 px preset, enable background whitening, set the target cap to 20KB, and add an optional 10KB minimum limit to meet strict portal ranges." }
  ],
  sources: [
    { title: "U.S. Department of State: Digital Image Requirements", publisher: "Travel.State.Gov", url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html" },
    { title: "ICAO Doc 9303: Machine Readable Travel Documents", publisher: "International Civil Aviation Organization", url: "https://www.icao.int/publications/pages/publication.aspx?docnum=9303" },
    { title: "ISO/IEC 10918-1: Information technology — Digital compression of continuous-tone still images", publisher: "International Organization for Standardization", url: "https://www.iso.org/standard/18902.html" },
  ],
};
