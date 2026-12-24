import type { ArticleContent } from "@/components/seo/ArticleGuide";

const DATE = "2026-12-24";
const rule52 = { title: "Rule 5.2, Privacy protection for filings made with the court", publisher: "Cornell Legal Information Institute", url: "https://www.law.cornell.edu/rules/frcp/rule_5.2" };
const redactionMethods = { title: "Proper redaction techniques", publisher: "U.S. District Court, Northern District of Alabama", url: "https://www.alnd.uscourts.gov/proper-redaction-techniques" };
const w9Announcement = { title: "Announcement 2026-20, electronic signatures and transition relief for Form W-9", publisher: "IRS", url: "https://www.irs.gov/pub/irs-drop/a-26-20.pdf" };
const esignDefinition = { title: "15 U.S.C. 7006, definition of electronic signature", publisher: "U.S. Government Publishing Office", url: "https://www.govinfo.gov/link/uscode/15/7006?link-type=html" };
const rentalScams = { title: "Rental listing scams", publisher: "Federal Trade Commission", url: "https://consumer.ftc.gov/articles/rental-listing-scams" };

export const redactionGuide: ArticleContent = {
  title: "How to Redact a PDF So Hidden Text Can’t Be Copied Back",
  description: "A black box drawn over text often leaves the words in the file. Test your PDF in ten seconds, then remove the text for good without uploading the document.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do you permanently redact a PDF?",
    answer: "Remove the text from the file instead of covering it. Mark each private detail, rebuild the marked pages as flat images with solid black areas, and save a new copy. Then try to select, copy and search for the hidden words. If nothing appears, the redaction worked.",
  },
  tool: { href: "/pdf/redact", label: "Redact a PDF on your device" },
  comparison: {
    heading: "Which redaction methods really remove the text?",
    headers: ["Method", "Looks hidden?", "Text still in the file?", "Safe to share?"],
    rows: [
      ["Black rectangle or highlighter", "Yes", "Yes, it can be selected or the shape removed", "No"],
      ["White text or white box", "Yes", "Yes", "No"],
      ["Deleting words in Word, then exporting", "Yes", "Sometimes, in tracked changes or metadata", "Only after cleaning"],
      ["Marker pen, then scan", "Mostly", "No text, but ink can be see-through", "Check at high zoom"],
      ["Rebuilding the page as an image", "Yes", "No", "Yes, after a check"],
      ["A true redaction command", "Yes", "No, if applied and saved", "Yes, after a check"],
    ],
    note: "Results depend on the software and version. Always test the exact file you are about to send.",
  },
  related: [
    { href: "/blog/redact-bank-statement-rental-application", label: "What to black out on a bank statement for a landlord" },
    { href: "/pdf/protect", label: "Add a password before you email the redacted copy" },
    { href: "/pdf/split", label: "Send only the pages the other side needs" },
    { href: "/blog/zero-knowledge-pdf-privacy-cloud-converter-risks", label: "How to check that a PDF tool does not upload your file" },
  ],
  sections: [
    { heading: "Test any redacted PDF in ten seconds", content: `Open the PDF and drag your cursor across the black area as if you were selecting a sentence. Copy, then paste into a plain text editor. If words appear, the redaction failed. Next, press Ctrl+F or Command+F and search for part of the hidden detail, such as the last four digits of an account number. A match under a black box means the text is still there.

Do this on every file, including ones that other people send you to forward. It takes a few seconds, and it catches the most common mistake: someone drew a shape on top of the page and assumed that was enough. A PDF stores text and shapes as separate objects. The shape sits above the text like a sticky note on a letter, and anyone can lift it.` },
    { heading: "Why a black box fails", content: `Courts have warned filers about this for years. The Northern District of Alabama lists white text, comment tools and drawn black-out shapes as wrong methods, because the text underneath can still be recovered. The same page warns that marker pen and tape can leave enough detail for a scanner to pick up.

There is a second, quieter problem. A PDF can hold more than what you see on the page: form field values, comments, links, bookmarks, attached files, hidden layers and document properties such as the author name. Covering a number on page two does nothing about the same number stored in a form field. A safe method has to deal with the visible text and with these extras.` },
    { heading: "How to redact a PDF without uploading it", content: `1. Open the redaction tool and choose your PDF. It opens in the browser tab and stays on your device.
2. Drag a box over each private detail. Cover the whole line height, and include labels that give the answer away, such as a bank name next to a partial number.
3. Go through every page. Names and account numbers often repeat in headers, footers and page two summaries.
4. Turn on "Flatten every page" if the file came from someone else, or if you are not sure what is hidden in it.
5. Press Redact permanently and download the new copy. Your original is not changed.

The tool draws each marked page as a picture, paints your boxes solid black on that picture, and puts only the picture in the new file. It then reopens the result and checks that no selectable text is left on those pages. If the check fails, you get an error instead of a download.` },
    { heading: "What you give up when a page becomes an image", content: `Flattening is safe because it is blunt. The words on a flattened page can no longer be selected, searched or read aloud by a screen reader, and links and form fields on it stop working. The file is often larger too, since a picture of a page takes more space than its text.

If you need the rest of the document to stay searchable, leave "Flatten every page" off. Pages without a box keep their text, as long as they have no links, comments or form fields. If the recipient needs accessible text, send a separate typed summary, or ask whether they accept a flattened copy. Keep your unredacted original somewhere private, because a flattened page cannot be turned back.` },
    { heading: "What to remove, with a court rule as a baseline", content: `Federal Rule of Civil Procedure 5.2 is a useful starting list even if you never go near a court. It limits filings to the last four digits of a Social Security, taxpayer or financial account number, the year of a birth date, and the initials of a minor.

For everyday sharing, add home addresses, phone numbers, signatures, medical details, QR codes and barcodes. Codes are easy to forget, and a phone can read them from a screenshot. Aadhaar letters, boarding passes and shipping labels all carry them. If you only need to share an Aadhaar card, UIDAI offers a masked version that shows just the last four digits, which is simpler than redacting your own copy.

Rules differ between courts, agencies and countries. This guide explains the technique; it does not tell you what a specific filing requires.` },
    { heading: "Before you press send", content: `Reopen the downloaded file, not the browser preview. Zoom to 200 percent and look at the edges of each box for the tops or tails of letters. Run the select, copy and search test again. Check the file name as well: "smith_ssn_redacted.pdf" gives away more than it should.

Then ask whether the reader can work out the hidden value from what is left. Two visible subtotals can reveal a third. A black box that is exactly as wide as a short surname narrows the choices. If the detail matters, widen the box or remove the whole line.` },
  ],
  faqs: [
    { question: "Can redacted text be recovered from a PDF?", answer: "Yes, if someone only drew a shape over it. The text stays in the file and can be selected or copied. It cannot be recovered from a page that was rebuilt as an image with the area painted black, because the text is no longer there." },
    { question: "Does printing to PDF remove hidden text?", answer: "Not reliably. Many PDF printers keep text as text, including words under a black shape. Test the new file by selecting and searching the covered area." },
    { question: "Can I redact a scanned PDF?", answer: "Yes. A scan is already an image, but it may have an invisible text layer added by OCR software. Flattening the page removes that layer along with the area you marked." },
    { question: "Is the PDF uploaded when I redact it here?", answer: "No. The page is drawn, blacked out and saved by your own browser. Loading the website uses the network, but your document is not sent." },
  ],
  sources: [redactionMethods, rule52, { title: "What is masked Aadhaar?", publisher: "UIDAI", url: "https://www.uidai.gov.in/283-faqs/aadhaar-online-services/e-aadhaar/1887-what-is-masked-aadhaar.html" }],
};

export const bankStatementGuide: ArticleContent = {
  title: "What to Black Out on a Bank Statement for a Landlord",
  description: "Landlords need proof of income, not your full account number. See what to hide on a bank statement, what to leave visible, and how to redact it privately.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "What should you redact on a bank statement for a rental application?",
    answer: "Hide all but the last four digits of the account number, plus card numbers, barcodes and unrelated transactions. Leave your name, the bank name, statement dates, salary deposits and balances visible. Tell the landlord that you redacted it, and ask first whether they accept redacted copies.",
  },
  tool: { href: "/pdf/redact", label: "Black out a bank statement privately" },
  comparison: {
    heading: "Bank statement checklist: hide it or show it?",
    headers: ["Item", "Usual choice", "Why"],
    rows: [
      ["Your name and address", "Show", "Matches the statement to your application"],
      ["Bank name and statement period", "Show", "Proves the statement is recent"],
      ["Salary or client deposits", "Show", "This is the income they want to check"],
      ["Opening and closing balance", "Show", "Often used to judge savings"],
      ["Account number", "Last four digits only", "The full number is not needed to verify income"],
      ["Card, loan and reference numbers", "Hide", "They have no bearing on rent"],
      ["Medical, legal or personal payments", "Hide", "Private, and not relevant"],
      ["Barcodes and QR codes", "Hide", "They can hold account details"],
    ],
    note: "A landlord or screening company can set its own rules. If they need an unredacted copy, ask why and how it will be stored.",
  },
  related: [
    { href: "/blog/redact-pdf-black-box-not-enough", label: "Check that your redaction cannot be undone" },
    { href: "/pdf/merge", label: "Combine pay stubs and statements into one PDF" },
    { href: "/pdf/protect", label: "Password-protect the PDF before emailing it" },
    { href: "/pdf/split", label: "Keep only the statement pages you were asked for" },
  ],
  sections: [
    { heading: "Check who is asking before you send anything", content: `Redaction protects the document. It does not protect you from sending it to the wrong person. The Federal Trade Commission warns that fake rental listings are used to collect Social Security numbers, driver’s licenses and pay stubs. Its advice is that a landlord does not need your Social Security number, credit score or other sensitive information until you have agreed to rent a place.

Visit the property, or have someone you trust visit it. Look up the owner or management company yourself, and call a number you found independently instead of the one in the listing. If you are pushed to send documents before a viewing, stop there.` },
    { heading: "What a landlord is trying to learn", content: `Most landlords use a statement to answer three questions. Is this your account? Does the income you listed arrive regularly? Do you have a cushion for the deposit and first month? Your name, the dates, the deposits and the balances answer all three. Where you bought lunch does not.

That gives you a simple test for each line: if hiding it would make one of those answers harder to see, leave it visible. If not, you can cover it. Take care not to hide something that changes the picture, such as a returned payment or an overdraft fee the application asks about. Redacting private details is reasonable; hiding facts you were asked to disclose can count against you or breach the application terms.` },
    { heading: "Ask first, then label your redactions", content: `Some screening companies reject any edited document, because edits are also how fake statements are made. A short message avoids a wasted day: "I can send my last two statements with the account number and unrelated purchases blacked out. Is that acceptable?"

If they say no, offer other proof: an employer letter, pay stubs with the ID number hidden, a bank’s own proof-of-funds letter, or a screening service that connects to your bank with your permission. When you do send a redacted copy, say so in the email. Obvious black boxes with a one-line explanation look honest. A statement with gaps and no explanation looks altered.` },
    { heading: "Step by step: redact the statement on your own device", content: `1. Download the statement as a PDF from your bank instead of taking a screenshot. It is easier to read and shows the full page.
2. Use the split tool if you only need certain months or pages.
3. Open the PDF in the redaction tool. It stays in your browser.
4. Draw a box over the first digits of the account number and leave the last four visible. Look for repeats in the page header, the payment slip and the final page.
5. Box any unrelated transactions. Cover the description and leave the date column alone, so the page still looks continuous.
6. Turn on "Flatten every page", since bank PDFs often contain links and hidden text.
7. Download the new copy, then try to select and search for your account number. Nothing should come up.` },
    { heading: "Example: a two-page statement", content: `Suppose page one shows your name, an account number, a balance summary and six deposits. Page two lists forty card payments. You cover the first digits of the account number on page one, and again in the header of page two. You leave both salary deposits and the balances visible. On page two you cover the descriptions of a pharmacy payment and a legal fee, and leave the rest.

The landlord can still see a full, continuous statement with matching totals. They cannot see your full account number or your health and legal matters. The whole job takes four boxes.` },
    { heading: "Send it and limit the copies", content: `Use the application portal if there is one, because email leaves copies in two mailboxes. If you must email it, add a password to the PDF and share that password by phone or text. Keep a note of what you sent, to whom and when.

After the decision, ask for your documents to be deleted if you did not get the place. You may not be able to force it, but a dated request is worth having. If you already sent an unredacted statement to someone who turns out not to be real, contact your bank straight away and follow the recovery steps at IdentityTheft.gov.` },
  ],
  faqs: [
    { question: "Will a landlord accept a redacted bank statement?", answer: "Many will if your name, dates, income and balances are visible. Some screening companies refuse edited files, so ask before you send it and offer pay stubs or an employer letter instead." },
    { question: "Is it legal to black out parts of a bank statement?", answer: "Hiding private details on your own copy is generally fine when you are open about it. Changing figures, or hiding something you were asked to disclose, is different and can have serious consequences." },
    { question: "Should I show my full account number?", answer: "It is rarely needed to check income. The last four digits are usually enough to match statements to each other. A full number may be needed later if you set up automatic rent payments." },
    { question: "Can I just draw a black box in a PDF viewer?", answer: "No. In many viewers the number stays under the box and can be copied. Use a method that removes the text, then test the file by selecting and searching for the number." },
  ],
  sources: [rentalScams, rule52, { title: "Identity theft recovery steps", publisher: "Federal Trade Commission", url: "https://www.identitytheft.gov/" }],
};

export const signGuide: ArticleContent = {
  title: "How to Sign a PDF Without Uploading It or Printing It",
  description: "Draw, type or photograph your signature and place it on a PDF in your browser. Learn when a simple e-signature is enough and when you need more than one.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How can I sign a PDF without uploading it?",
    answer: "Use a signing tool that runs inside your browser. Open the PDF, draw or type your signature, drag it onto the signature line, add the date and download the signed copy. The file never leaves your device, and you do not need to print, scan or create an account.",
  },
  tool: { href: "/pdf/sign", label: "Sign a PDF on your device" },
  comparison: {
    heading: "Signature image, e-sign service or digital certificate?",
    headers: ["Type", "What it shows", "Good for", "Weak point"],
    rows: [
      ["Signature placed on a PDF", "Your mark on the page", "Permission slips, simple agreements, forms", "No built-in proof of who signed"],
      ["E-sign service", "Mark plus email, time and activity log", "Client contracts, several signers", "Document is uploaded; often paid"],
      ["Certificate-based digital signature", "Signer’s certificate and any later change", "Regulated or high-value files", "Needs a certificate and setup"],
      ["Print, sign and scan", "Ink on paper", "Offices that insist on wet ink", "Slow, and scans can be hard to read"],
    ],
    note: "The recipient decides what they accept. Ask before you sign anything important.",
  },
  related: [
    { href: "/blog/sign-w9-pdf-irs-electronic-signature-rules", label: "Sign a W-9 under the new IRS e-signature rules" },
    { href: "/pdf/merge", label: "Add the signed page back into a longer contract" },
    { href: "/pdf/protect", label: "Lock the signed PDF with a password" },
    { href: "/invoice", label: "Send a free PDF invoice once the contract is signed" },
  ],
  sections: [
    { heading: "Sign a PDF in five steps", content: `1. Open the signing tool and choose your PDF. The pages appear in the browser tab.
2. Create your signature. Draw it with a mouse, finger or stylus, type your name, or upload a photo of your signature on white paper.
3. Go to the page you need to sign and press Add signature. Drag it onto the line, and use the corner handle to resize it.
4. Add the date if the form asks for one. You can edit the text first to match the format on the form.
5. Create the signed PDF, download it, and open the download to check that everything sits where you want it.

You can place the same signature on several pages, for example initials on each page and a full signature on the last. The text of the document stays selectable, because the tool adds your signature on top and leaves the page itself alone.` },
    { heading: "Is a drawn or typed signature valid?", content: `In the United States, the ESIGN Act defines an electronic signature broadly: a sound, symbol or process attached to a record and adopted by a person with the intent to sign. A contract cannot be refused legal effect solely because its signature is electronic. A drawn or typed signature can meet that definition.

Validity is only half the story, though. If someone later says "I never signed that", a picture of a name proves little by itself. What helps is the trail around it: the email you sent it from, the reply that confirms it, and the payments that followed. Some documents sit outside the ESIGN general rule, including wills and many family law papers, and other countries have their own rules. For anything valuable or unusual, ask a lawyer which kind of signature you need.` },
    { heading: "Why people avoid uploading contracts", content: `Most online signing pages send your file to a server first. That may be fine for a gym waiver. It deserves more thought for an employment contract, a settlement or a tax form with your Social Security number on it. Once uploaded, the copy is governed by that company’s storage and deletion policy.

A browser-based tool avoids that copy. You can check this for yourself: open your browser’s developer tools, choose the Network tab, sign a test PDF and watch for any request that carries your file. You should only see the website loading its own code.` },
    { heading: "Get a clean signature from a photo", content: `Sign with a dark pen on plain white paper. Photograph it from straight above in daylight, and keep your shadow off the page. Crop the photo roughly so there are no table edges in it. When you upload it, leave "Remove the white paper background" on. That makes the paper transparent, so the signature line and any printed text stay visible behind your ink.

If parts of the signature disappear, the ink was too light. Use a thicker pen or take the photo in better light. If you see a grey patch, a shadow is being read as ink, so retake it. Drawing with a finger on a phone is often quicker than fixing a poor photo.` },
    { heading: "Protect the signed copy", content: `Your signature image is now part of the PDF, and someone could copy it out of the page. That is true of any signature picture, including one in a scanned document. Send signed files only to the people who need them, and keep the final version under a clear name such as "lease-signed-2026-12-24.pdf".

Adding a password stops casual opening but does not prove who signed. If the PDF already holds a certificate-based digital signature, do not add anything to it: any edit makes that earlier signature show as invalid. The tool warns you when it finds one, so you can ask the sender how they want you to countersign.` },
    { heading: "When this method is the wrong choice", content: `Use an e-sign service when several people must sign in order, or when you want a log of email addresses and times. Use a certificate-based signature when a regulator, bank or court asks for one by name. Use pen and paper when a notary or witness must watch you sign, unless your state allows a remote process and the recipient accepts it.

For everything else, such as a school form, a simple freelance agreement or a quote approval, a signature placed on the PDF is quick and widely accepted. If you are unsure, send one line first: "Is a PDF with my electronic signature fine for this?"` },
  ],
  faqs: [
    { question: "Is it free to sign a PDF here?", answer: "Yes. There is no charge, account, watermark or daily limit. The practical limit is your device’s memory." },
    { question: "Can I sign a PDF on my phone?", answer: "Yes. Open the tool in your phone’s browser, draw with your finger and drag the signature into place. Very large PDFs can be slow on older phones." },
    { question: "Is this the same as a digital signature?", answer: "No. It places a visible signature on the page. A digital signature uses a certificate to show who signed and whether the file changed afterwards. Some organizations require that type." },
    { question: "Can I remove the signature later?", answer: "Remove it before you create the signed PDF, or go back to your original file. The original is never changed." },
  ],
  sources: [esignDefinition, { title: "15 U.S.C. chapter 96, electronic signatures in commerce", publisher: "U.S. Government Publishing Office", url: "https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap96.htm" }, { title: "Drawing images on PDF pages", publisher: "pdf-lib project", url: "https://pdf-lib.js.org/" }],
};

export const w9Guide: ArticleContent = {
  title: "Sign a W-9 Electronically: New IRS Rules and Safe Steps",
  description: "The IRS updated its W-9 e-signature rules in December 2026. See what a client can accept, why a typed name may fail, and how to sign without an upload.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "Can you sign a W-9 electronically?",
    answer: "Yes. For forms submitted from December 7, 2026, a client may accept an electronically signed W-9 even without a special system, if the form reasonably shows that you signed it. A typed name alone is not enough. Add a date and a statement that you signed electronically.",
    note: "Based on IRS Announcement 2026-20. The client who requests the form decides how they want to receive it.",
  },
  tool: { href: "/pdf/sign", label: "Sign your W-9 on your device" },
  comparison: {
    heading: "Will this W-9 signature be accepted?",
    headers: ["What is on the signature line", "Fits the IRS announcement?", "What to do"],
    rows: [
      ["Only your typed name", "No, not without more information", "Add a date and an e-sign statement"],
      ["Name, date and time, and “electronically signed”", "Yes, this follows the IRS example", "Keep a copy with your email"],
      ["Drawn signature and date", "Not addressed directly", "Add an e-sign statement and ask the client"],
      ["Signature from an e-sign service with a record", "Can qualify", "Save the completion record"],
      ["Ink signature, scanned", "The usual paper route", "Check that the scan is readable"],
    ],
    note: "The client may also rely on other records they collected that support your signature.",
  },
  related: [
    { href: "/calc/freelance-tax", label: "Estimate the tax on your 1099 income" },
    { href: "/blog/freelance-invoice-payment-terms-guide", label: "Set invoice terms and understand 1099-NEC reporting" },
    { href: "/pdf/protect", label: "Add a password before you email your W-9" },
    { href: "/blog/sign-pdf-without-uploading", label: "General guide to signing PDFs privately" },
  ],
  sections: [
    { heading: "What changed in December 2026", content: `For years, IRS guidance on electronic W-9s focused on clients who ran their own electronic system for collecting them. Announcement 2026-20 widened that. It applies to forms submitted on or after December 7, 2026, and lets any requester accept a W-9 with an electronic signature in any form, as long as four conditions are met.

In plain words: the person named on the form has to be the one who signs. The signature must confirm the form in the same way ink would. It must be the last thing you add. And the form must reasonably show that it was signed electronically by you or by someone authorized to sign for you.

The announcement also gives clients a transition period when the IRS releases a new version of the form, so a recently replaced version does not have to be redone overnight.` },
    { heading: "Why a typed name can be rejected", content: `The IRS example is specific. A signature block that shows the signer’s name, a time and date stamp, and a statement that the form was electronically signed can be treated as signed. A typed name with nothing else cannot.

The announcement does not say whether a picture of a signature is enough by itself. The safe approach is to add the supporting details anyway. Put your signature on the line, then add a short note next to it, such as "Electronically signed by Dana Lee, 12/24/2026 2:15 PM". It takes a few extra seconds and gives your client’s accounts team what the IRS example describes.` },
    { heading: "Fill in and sign the form without uploading it", content: `1. Download the current Form W-9 from irs.gov. Do not use a copy from a search result or an old email.
2. Fill in your name, tax classification, address and taxpayer number in a PDF reader, then save it.
3. Open the saved file in the signing tool. It stays in your browser, which matters because this form carries your Social Security number or EIN.
4. Add your signature to the "Signature of U.S. person" line.
5. In the tool’s date box, type the date, or the full note described above, and add it to the page. Do this last, because the signature has to be your final entry.
6. Download the signed copy and check that your number is readable and nothing overlaps it.

If your reader saved the form with locked fields and the tool cannot open it, print the filled form to a new PDF and sign that copy.` },
    { heading: "Send it safely", content: `A W-9 holds your name, address and taxpayer number, which is what someone needs to impersonate you. Give it to the client who asked for it. It does not go to the IRS.

Before replying to an emailed request, confirm it with someone you already know at the company. Fake W-9 requests are a simple way to collect Social Security numbers. Use the client’s vendor portal if they have one. Otherwise add a password to the PDF and share the password by phone. If you work as a sole proprietor and would rather not hand out your Social Security number, you can apply for an EIN for free on irs.gov and use that instead.` },
    { heading: "Do you have to sign at all?", content: `Sometimes a signature is not required. The form’s instructions explain when. For many ordinary payments for services, you must give your correct taxpayer number, but you are not required to sign the certification unless you have been told that you gave an incorrect number before. Clients often ask for a signature anyway, because it is simpler to have one rule for every vendor.

If you do not return the form, the client may have to hold back part of your payment as backup withholding. The rate is 24%, so signing quickly is usually easier than arguing about it. Read Part II of the current instructions if your situation is unusual, for example if you are exempt or were notified about backup withholding.` },
    { heading: "After the W-9: what your client reports", content: `Your client uses the W-9 to prepare Form 1099-NEC. For payments made in 2026, the general reporting threshold is $2,000. For 2027, the IRS inflation adjustment raises the figure to $2,100. The threshold only decides whether a form is sent. You owe tax on freelance income either way.

Keep your own record of what you billed, so you can check the 1099 when it arrives in January or February. If the amounts do not match, ask for a corrected form before you file. A folder with your signed W-9, invoices and payment dates is all you need.` },
  ],
  faqs: [
    { question: "Does a W-9 need a handwritten signature?", answer: "No. The IRS lets requesters accept electronic signatures that meet its conditions. Your client may still choose to ask for ink, so check with them if they reject an electronic copy." },
    { question: "Is a typed name enough on a W-9?", answer: "Not alone. IRS Announcement 2026-20 says a typed name on the signature line without other information does not show that the form was signed. Add a date and time and an electronic signature statement." },
    { question: "Do I send my W-9 to the IRS?", answer: "No. You give it to the person or business that asked for it. They keep it and use it to prepare information returns." },
    { question: "Is it safe to fill in a W-9 on a website?", answer: "Be careful with any site that uploads the form, since it contains your taxpayer number. The signing tool here works inside your browser and does not send the document anywhere." },
  ],
  sources: [w9Announcement, { title: "About Form W-9 and current instructions", publisher: "IRS", url: "https://www.irs.gov/forms-pubs/about-form-w-9" }, { title: "Instructions for Forms 1099-MISC and 1099-NEC", publisher: "IRS", url: "https://www.irs.gov/instructions/i1099mec" }, { title: "Revenue Procedure 2026-35, 2027 inflation adjustments", publisher: "IRS", url: "https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" }],
};

export const hourlyRateGuide: ArticleContent = {
  title: "How to Set a Freelance Hourly Rate That Covers 1099 Tax",
  description: "Turn the salary you want into an hourly rate that covers self-employment tax, expenses and unpaid hours. Includes 2027 figures and a worked example.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I calculate my freelance hourly rate?",
    answer: "Add the take-home pay you want, your yearly expenses and your estimated taxes. Divide that total by the hours you can bill, not the hours you work. To keep $60,000 with $6,000 of expenses and 1,150 billable hours, a single filer needs about $76 an hour in 2027.",
    note: "Example assumes 5% state tax, the standard deduction and the 20% business income deduction.",
  },
  tool: { href: "/calc/freelance-tax", label: "Calculate your rate and 1099 tax" },
  comparison: {
    heading: "Hourly rate needed for each take-home goal (2027, single)",
    intro: "Assumes $6,000 of yearly expenses, 5% state tax, no other job, the standard deduction and the 20% qualified business income deduction.",
    headers: ["Take-home goal", "Total to bill", "Rate at 1,000 hours", "Rate at 1,300 hours", "Rate at 1,500 hours"],
    rows: [
      ["$40,000", "$59,024", "$60", "$46", "$40"],
      ["$60,000", "$86,822", "$87", "$67", "$58"],
      ["$80,000", "$117,015", "$118", "$91", "$79"],
      ["$100,000", "$148,016", "$149", "$114", "$99"],
    ],
    note: "Calculated with the tool on this site and rounded up to the next dollar. Planning figures, not tax advice.",
  },
  related: [
    { href: "/invoice", label: "Put your new rate on a free PDF invoice" },
    { href: "/blog/invoice-discount-before-or-after-tax", label: "Apply a discount to an invoice correctly" },
    { href: "/receipt", label: "Log business expenses as you go" },
    { href: "/blog/freelance-invoice-payment-terms-guide", label: "Choose payment terms so the money arrives" },
  ],
  sections: [
    { heading: "Why your old salary divided by 2,080 is too low", content: `An employee who earns $60,000 for 2,080 hours makes about $29 an hour. Charge that as a freelancer and you will earn far less than before. Three things change.

You pay both halves of Social Security and Medicare. Your employer used to cover one half. You pay for your own equipment, software and insurance. And you cannot bill every hour you work. Finding clients, writing quotes, invoicing and learning are real work, but no one pays for them directly. All three have to be built into the rate.` },
    { heading: "Step 1: count the hours you can bill", content: `Start with 52 weeks. Take away holidays, sick days and slow weeks. Many people end up near 46. Then estimate billable hours in a normal week. If you work 40 hours, 20 to 28 billable hours is a realistic range for someone who also finds their own clients.

With 46 weeks at 25 hours, you have 1,150 billable hours, a little over half of a 2,080-hour work year. This number moves your rate more than any tax rule, so check it against your calendar for the past two months instead of guessing. If you are just starting, use a lower figure for the first year.` },
    { heading: "Step 2: estimate self-employment tax", content: `Self-employment tax is 15.3%: 12.4% for Social Security and 2.9% for Medicare. It applies to 92.35% of your profit, once your net earnings reach $400. The Social Security part stops at a yearly limit, which is $184,500 for 2026 and $192,300 for 2027. Wages from a regular job count toward that limit first.

On $80,000 of profit, the sum is $80,000 × 0.9235 × 0.153 = $11,304. You can deduct half of that, $5,652, when you work out your income tax. High earners pay an extra 0.9% Medicare tax above $200,000, or $250,000 for married couples filing jointly.` },
    { heading: "Step 3: add income tax", content: `Federal income tax is charged on what is left after deductions. For 2027, the standard deduction is $16,600 for a single filer and $33,200 for a married couple filing jointly. Many sole proprietors can also deduct up to 20% of qualified business income. That full deduction applies below a taxable income of $208,300, or $416,600 on a joint return. Above those points the rules get more complex.

Continue the example: $80,000 of profit, single, no other income, 2027. Take off half of the self-employment tax, the standard deduction and the business income deduction, and taxable income is about $46,200. Federal income tax is roughly $5,290. With self-employment tax, the federal total is close to $16,600, or 21% of profit. State tax comes on top, and some states have none.` },
    { heading: "Step 4: divide, then sanity-check the rate", content: `Now put it together. You want to keep $60,000. Expenses are $6,000. In 2027, a single filer in a state with a 5% tax needs to bill about $86,800. Divide by 1,150 hours and you get $76 an hour.

Tax depends on income, and the income you need depends on tax, so solving it by hand means going round in circles. The calculator does that part for you. Compare the answer with what clients in your field pay. If the market rate is lower, you have four choices: bill more hours, cut expenses, move to work that pays more, or price by project so faster work earns you more.` },
    { heading: "Step 5: set tax money aside from each payment", content: `No one withholds tax from a 1099 payment. If you expect to owe $1,000 or more, you generally need to pay the IRS during the year. For 2027 income, the due dates are April 15, June 15 and September 15, 2027, and January 18, 2028.

You can usually avoid an underpayment penalty by paying at least 90% of this year’s tax or 100% of last year’s, whichever is smaller. Higher earners have a stricter rule, explained in IRS Publication 505. A simple habit is to move a fixed share of every payment into a separate account the day it arrives. The calculator shows an amount for each quarter. If your income jumps, run it again.` },
    { heading: "What this method leaves out", content: `The estimate does not include health insurance, retirement savings, tax credits, itemized deductions, a spouse’s income or city taxes with special rules. Add health and retirement costs to your take-home goal so the rate covers them. If you run an S corporation, or live outside the United States, the sums are different.

Treat the result as a floor. It tells you the lowest rate that meets your goal, not what your work is worth to a client. Review it once a year, and whenever your billable hours change. For decisions with real money attached, check the numbers with a tax professional.` },
  ],
  faqs: [
    { question: "How much should a freelancer set aside for taxes?", answer: "It depends on profit, state and filing status. In the 2027 examples here, federal tax alone takes about 19% of a $50,000 profit and about 24% of a $120,000 profit for a single filer. Add your state rate, then adjust with the calculator." },
    { question: "Do I pay tax on 1099 income under $2,000?", answer: "Yes. The $2,000 figure for 2026 decides when a client generally has to send a 1099-NEC. Your income is taxable whether or not you receive a form." },
    { question: "Is self-employment tax the same as income tax?", answer: "No. Self-employment tax pays for Social Security and Medicare. Income tax is separate and uses brackets. Most profitable freelancers owe both." },
    { question: "Should I charge hourly or per project?", answer: "Work out your hourly floor first. Then multiply it by a realistic time estimate, plus a margin for changes, to get a project price that does not fall below it." },
  ],
  sources: [
    { title: "Self-employment tax (Social Security and Medicare taxes)", publisher: "IRS", url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" },
    { title: "Contribution and benefit base", publisher: "Social Security Administration", url: "https://www.ssa.gov/oact/cola/cbb.html" },
    { title: "Revenue Procedure 2026-35, 2027 inflation adjustments", publisher: "IRS", url: "https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" },
    { title: "Estimated taxes", publisher: "IRS", url: "https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes" },
  ],
};

export const increaseKbGuide: ArticleContent = {
  title: "Increase Signature or Photo Size in KB for Exam Portals",
  description: "Portal says your photo or signature is too small? Raise the KB the right way with more pixels or higher JPEG quality, and stay inside the size limits.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "How do I increase the KB size of a signature or photo?",
    answer: "Start again from the original photo, not the small copy. Export it with more pixels, up to the portal’s maximum, and at higher JPEG quality. If a signature is still too small, turn off background whitening, because plain white paper compresses to almost nothing. Then check the size.",
  },
  tool: { href: "/image/portal-resizer", label: "Resize to a minimum and maximum KB" },
  comparison: {
    heading: "Photo and signature limits on common portals",
    headers: ["Portal", "Photo", "Signature", "Notes"],
    rows: [
      ["GATE 2027", "200×260 to 530×690 px, up to 600 KB", "250×80 to 580×180 px, up to 300 KB", "From the official brochure"],
      ["SSC CGL 2026", "Live photo captured in the form", "10–20 KB JPEG", "Read the notice for the size in cm"],
      ["IBPS 2026", "20–50 KB, 200×230 px preferred", "10–20 KB, 140×60 px preferred", "Black ink on white paper"],
      ["US visa (DS-160)", "600×600 to 1200×1200 px, up to 240 KB", "Not requested as an image", "Square JPEG"],
    ],
    note: "GATE and US visa values were checked against official documents. SSC and IBPS values come from published summaries of the 2026 notices. Limits change, so your current notification always wins.",
  },
  related: [
    { href: "/blog/signature-photo-resize-100kb-50kb-exam-portals", label: "Bring a large photo or signature under 100KB, 50KB or 20KB" },
    { href: "/pdf/from-image", label: "Turn certificate photos into one PDF" },
    { href: "/pdf/compress", label: "Reduce a PDF certificate to the portal limit" },
  ],
  sections: [
    { heading: "Why a portal rejects a file for being too small", content: `Many forms set a minimum as well as a maximum, for example 10 KB to 20 KB. The minimum is a rough quality check. A 4 KB signature is often a tiny or blurred image that nobody can compare with your real signature later.

You usually fall below the minimum for one of three reasons. The image has too few pixels because it was already shrunk. It was saved at low JPEG quality by a messaging app. Or it is a clean signature on pure white, which compresses extremely well. The fix depends on the reason, so check the pixel size first. On a computer, right-click the file and open Properties or Get Info.` },
    { heading: "Start from the original photo", content: `Do not enlarge the small copy. Stretching a 140-pixel image to 580 pixels adds KB but no detail, and the result looks soft. Find the original in your camera roll, or take a new photo in daylight from straight above.

If the only copy you have came through a chat app, ask for it to be sent again as a document or file. Most chat apps reduce photos heavily unless you do that.` },
    { heading: "Raise the KB in the right order", content: `1. Open the original in the resizer and choose Photo or Signature.
2. Set the pixel size. If the portal gives a range, pick a value near the top of it. More pixels is the cleanest way to gain KB.
3. Set the maximum KB to the portal’s limit. The tool looks for the highest JPEG quality that fits under it.
4. Enter the portal’s minimum in the minimum KB box, so you are warned if the result is too small.
5. For a signature that is still too small, turn off "Whiten paper background". Natural paper texture takes up space, and most portals accept it if the paper looks clean and light.
6. Download the file and check its size on your device before you upload it.` },
    { heading: "Example: a signature stuck at 6 KB", content: `A form asks for a signature between 10 KB and 20 KB and gives no pixel size. Your file is 300×100 pixels with a pure white background, and it comes out at 6 KB even at the best quality.

Raise the size to 580×193 pixels. That keeps the same 3:1 shape and has almost four times as many pixels, so the file grows well past 10 KB in most cases. If it now goes over 20 KB, leave the pixels alone and let the 20 KB maximum bring the quality down slightly. If the portal does fix the size at 140×60 pixels, you cannot add pixels. Turn off whitening instead and use a thicker pen, since more ink edges also mean more data.` },
    { heading: "Tricks to avoid", content: `Some sites increase the KB by adding empty data to the end of the file. The size changes but the picture does not. The upload may pass, and the photo can still be rejected later when a person looks at it. Some portals also re-save your image, which strips the padding out.

Changing the DPI value alone does nothing either. DPI is a printing note stored in the file. Portals look at pixels and bytes. Renaming a PNG to .jpg does not convert it, and a strict checker will notice. Large blank borders can break rules about how much of the frame your face or signature must fill.` },
    { heading: "GATE applicants: use the range", content: `The GATE 2027 brochure sets a range, not one fixed size. A signature can be 250×80 to 580×180 pixels and up to 300 KB, and its width should be 2.75 to 3.75 times its height. A 480×160 image meets the ratio and sits comfortably inside the range. The signature should fill 70 to 80 percent of the cropped image, in black or dark blue ink.

The photo can be 200×260 to 530×690 pixels and up to 600 KB, with the face covering 60 to 70 percent. A 413×531 export fits. Older articles still quote limits from earlier years, so use the brochure from the institute that runs your year’s exam.` },
  ],
  faqs: [
    { question: "How can I increase a signature from 20 KB to 80 KB?", answer: "Export it again from the original photo with more pixels, set the maximum to 80 KB and turn off background whitening. Stay inside any pixel limits the portal gives. If the portal allows a range, you do not need to hit exactly 80 KB." },
    { question: "Does increasing KB improve image quality?", answer: "Only if the extra data comes from the original photo. Enlarging or padding a small copy adds bytes without adding detail." },
    { question: "Does changing DPI increase the file size?", answer: "No. DPI is a print setting. The file size depends on the number of pixels, the JPEG quality and how detailed the picture is." },
    { question: "Are my photo and signature uploaded?", answer: "No. The resizer crops and compresses them in your browser. The only upload is the one you make to the exam or visa portal." },
  ],
  sources: [
    { title: "GATE 2027 Information Brochure, section 6.7", publisher: "IIT Madras", url: "https://gate2027ib.iitm.ac.in/GATE2027-IB.pdf" },
    { title: "Digital image requirements", publisher: "U.S. Department of State", url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html" },
    { title: "HTMLCanvasElement.toBlob() quality parameter", publisher: "Mozilla MDN", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob" },
  ],
};

export const invoiceDiscountGuide: ArticleContent = {
  title: "Invoice Discount Before or After Tax? Formula and Examples",
  description: "Work out line totals, discounts and tax on an invoice in the right order. Includes a worked example, early-payment discounts and common rounding mistakes.",
  published: DATE,
  updated: DATE,
  quickAnswer: {
    question: "Is an invoice discount applied before or after tax?",
    answer: "A discount you give at the time of sale is normally taken off first, and tax is charged on the reduced amount. An early-payment discount is different: many places tax the full price until the customer pays early. Check your state or country’s rule before you send the invoice.",
  },
  tool: { href: "/invoice", label: "Create an invoice with automatic totals" },
  comparison: {
    heading: "How different discounts usually affect the taxable amount",
    headers: ["Discount", "$1,000 sale, 8% tax", "Taxable amount", "Total due"],
    rows: [
      ["None", "No reduction", "$1,000", "$1,080.00"],
      ["10% off, shown on the invoice", "$100 off", "$900", "$972.00"],
      ["2% if paid within 10 days (Idaho rule)", "$20 off when paid early", "$1,000", "$1,060.00"],
      ["$100 coupon repaid by a manufacturer (Idaho rule)", "$100 off for the customer", "$1,000", "$980.00"],
    ],
    note: "Idaho’s published guidance is used here as one example; the 8% rate is only for easy arithmetic. Other states and countries can differ.",
  },
  related: [
    { href: "/blog/freelance-invoice-payment-terms-guide", label: "Write clear Net 15 and Net 30 payment terms" },
    { href: "/calc/freelance-tax", label: "Work out the hourly rate you need after tax" },
    { href: "/blog/freelance-hourly-rate-1099-tax", label: "Set a rate before you offer a discount" },
    { href: "/receipt", label: "Record an expense for your books" },
  ],
  sections: [
    { heading: "The order of steps", content: `1. Multiply quantity by rate on each line and round to two decimals.
2. Add the lines to get the subtotal.
3. Take off the discount.
4. Charge tax on what is left.
5. Add the tax to get the total due.

As a formula: Total = (Subtotal − Discount) × (1 + Tax rate). This is the order our invoice generator uses. It suits a discount that you, the seller, give at the time of the sale and show on the invoice. It is a calculation order, not a ruling on what your tax office requires.` },
    { heading: "Worked example with real line items", content: `A designer bills 12 hours at $65 and one logo package at $350. The client gets 10% off, and the service is taxed at 8.25% where they are.

Line 1 is 12 × 65 = $780.00. Line 2 is $350.00. The subtotal is $1,130.00. The discount is $113.00, which leaves $1,017.00. Tax is 1,017 × 0.0825 = $83.90. The total due is $1,100.90.

Now do it in the wrong order. Tax on the full $1,130 is $93.23. Take 10% off only the subtotal and the client pays $1,110.23. That is $9.33 of tax on money you never charged. On one invoice it is an awkward email. Over a year it is a reconciliation problem.` },
    { heading: "Why early-payment discounts are different", content: `"2/10 Net 30" means the client can take 2% off if they pay within 10 days; otherwise the full amount is due in 30. When you issue the invoice, you do not know whether the discount will be used.

Places handle that in different ways. Idaho’s tax commission says to charge sales tax on the amount before a prompt payment discount. In the United Kingdom, VAT is due on the amount the customer really pays, so the invoice shows VAT on the full price together with the discount terms, and the supplier adjusts if the client pays early. Do not reuse one country’s wording for another.

On the invoice, put the offer in the notes: "2% discount if paid by January 10, 2027. Otherwise the full amount is due by January 30, 2027." Do not subtract it from the total in advance.` },
    { heading: "Is your work even taxable?", content: `Before you worry about the order, check whether tax applies at all. Many US states do not charge sales tax on most professional services, but do charge it on goods, and some tax digital products or certain services. In countries with VAT or GST, services are usually taxable once you are registered.

If your service is not taxable, set the tax rate to 0 and the order no longer matters: subtotal minus discount is the total. If one invoice mixes taxable and non-taxable lines, a single tax rate for the whole invoice will be wrong. Split it into two invoices, or use accounting software that sets tax line by line.` },
    { heading: "Rounding mistakes that cause a one-cent dispute", content: `Two people can use the same numbers and end up a cent apart. One rounds each line; the other rounds only the total. Neither is wrong, but the invoice has to be consistent with what it shows. If a client adds up your visible line totals, they should get your subtotal.

Round each line to two decimals, add the rounded lines, and round the tax once at the end. Avoid quantities such as 3.333 hours; bill 3.25 or 3.5 instead. Never type a total by hand over a calculated one. If a price must land on a round figure, change the rate or the discount so the sums still work.` },
    { heading: "Show the discount clearly", content: `Put the discount on its own line with its reason: "Returning client, 10%". That helps in three ways. The client sees the value of what they got. Your records show the normal rate, so the next invoice does not start from the lower price. And some tax offices, Idaho’s among them, only accept a discount as reducing the taxable price when it is listed separately on the invoice.

Before you send it, read the invoice as if you were the client’s accountant. Quantity times rate should match each line, and the lines should match the subtotal. The discount and tax rates should be visible, and the due date should be an actual date.` },
  ],
  faqs: [
    { question: "What is the formula for discount and tax on an invoice?", answer: "Total = (Subtotal − Discount) × (1 + Tax rate). For $500 with a 10% discount and 8% tax, that is (500 − 50) × 1.08 = $486.00." },
    { question: "Does the order matter if both are percentages?", answer: "If the discount also reduces the tax, the final total is the same either way. It still matters, because the tax amount shown on the invoice is what you report and pay." },
    { question: "Should I charge tax on shipping or expenses?", answer: "It depends on local rules and sometimes on whether shipping is listed separately. Check with your tax office, and keep each item on its own line so it can be treated correctly." },
    { question: "Can the invoice generator work this out for me?", answer: "Yes. Enter quantities, rates, a discount percentage and a tax percentage. It applies the discount first, then tax, and creates a PDF without a watermark. You choose the correct tax rate." },
  ],
  sources: [
    { title: "Sales price: discounts, coupons and prompt payment", publisher: "Idaho State Tax Commission", url: "https://tax.idaho.gov/taxes/sales-use/guides-for-certain-groups/retailers/sales-price/" },
    { title: "Prompt payment discounts (VATVAL08500)", publisher: "HM Revenue & Customs", url: "https://www.gov.uk/hmrc-internal-manuals/vat-valuation/vatval08500" },
    { title: "Price reductions and discounts, Sales Tax Information Bulletin 58", publisher: "Indiana Department of Revenue", url: "https://secure.in.gov/dor/files/sib58.pdf" },
  ],
};
