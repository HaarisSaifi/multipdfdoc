const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const { PDFDocument } = require("pdf-lib");

// Run the actual TypeScript modules, without introducing a runner dependency.
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, ...args) {
  return resolve.call(this, name.startsWith("@/") ? path.resolve("src", name.slice(2)) : name, ...args);
};
for (const ext of [".ts", ".tsx"]) require.extensions[ext] = (mod, filename) => {
  mod._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText, filename);
};

const { formatLocalDate } = require("../src/lib/local-date.ts");
const { parsePageRange } = require("../src/lib/pdf/page-range.ts");
const { createBusinessDocument, roundMoney } = require("../src/lib/pdf/business-document.ts");
let checks = 0;
async function test(name, fn) { await fn(); checks++; console.log(`PASS ${name}`); }
(async () => {
  await test("local calendar dates preserve the selected day", () => { assert.equal(formatLocalDate(new Date(2026, 9, 7, 0, 15)), "2026-10-07"); });
  await test("strict ranges reject malformed, reversed and out-of-bounds entries", () => {
    assert.deepEqual(parsePageRange("1, 3-4, 3", 4), [0, 2, 3]);
    for (const text of ["1x", "3-1", "0", "5", "1,,2", "1-2-3", ""]) assert.throws(() => parsePageRange(text, 4));
  });
  await test("local OCR cancellation and timeout do not leave a pending operation", async () => {
    const { waitForOcr } = require("../src/lib/pdf/local-ocr.ts");
    const controller = new AbortController();
    const pending = waitForOcr(new Promise(() => {}), controller.signal, 1000);
    controller.abort(); await assert.rejects(pending, error => error.name === "AbortError");
    await assert.rejects(waitForOcr(new Promise(() => {}), new AbortController().signal, 5), /too long/);
    assert.equal(await waitForOcr(Promise.resolve("ready"), new AbortController().signal), "ready");
  });
  await test("business exports paginate long descriptions and reject unsupported script explicitly", async () => {
    const data = { title: "Invoice", number: "TEST", details: ["Issuer: Fixture"], items: Array.from({ length: 35 }, (_, i) => ({ description: `ROW_${i} ` + "Long description ".repeat(20), amount: 1.01 })), totals: [{ label: "Total", amount: 35.35 }], currency: "USD", notes: ["FINAL_NOTE"] };
    const bytes = await createBusinessDocument(data); const pdf = await PDFDocument.load(bytes); assert.ok(pdf.getPageCount() > 1);
    const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
    const rendered = await pdfjs.getDocument({ data: bytes.slice(), isEvalSupported: false, standardFontDataUrl: path.resolve("node_modules/pdfjs-dist/standard_fonts") + path.sep }).promise;
    let text = ""; for (let i = 1; i <= rendered.numPages; i++) text += (await (await rendered.getPage(i)).getTextContent()).items.map(item => item.str || "").join(" ");
    await rendered.destroy(); assert.ok(text.includes("ROW_34")); assert.ok(text.includes("FINAL_NOTE"));
    await assert.rejects(createBusinessDocument({ ...data, notes: ["हिंदी"] }), /does not support/);
    assert.equal(roundMoney(1.005), 1.01);
  });
  await test("preliminary GPA excludes in-progress courses and never divides by zero", () => {
    const { computeGpa } = require("../src/lib/gpa.ts");
    const rows = [
      { grade: "A", level: "ap_ib", credits: 1, status: "completed" },
      { grade: "B", level: "regular", credits: 1, status: "completed" },
      { grade: "F", level: "ap_ib", credits: 1, status: "in_progress" },
      { grade: "A", level: "honors", credits: 0, status: "completed" },
    ];
    const all = computeGpa(rows), done = computeGpa(rows, { completedOnly: true });
    assert.equal(done.credits, 2); assert.equal(done.unweighted, 3.5); assert.equal(done.weighted, 4.0);
    assert.equal(all.credits, 3); assert.ok(Math.abs(all.unweighted - 7 / 3) < 1e-9); assert.ok(Math.abs(all.weighted - 8 / 3) < 1e-9); // F earns no AP bonus
    assert.deepEqual(computeGpa([{ grade: "A", level: "regular", credits: 0 }]), { credits: 0, unweighted: null, weighted: null });
  });
  await test("JSON-LD safely encodes closing script sequences", () => {
    const React = require("react"), { renderToStaticMarkup } = require("react-dom/server");
    const { JsonLd } = require("../src/components/seo/JsonLd.tsx");
    const html = renderToStaticMarkup(React.createElement(JsonLd, { data: { name: "</script><script>alert(1)</script>" } }));
    assert.equal((html.match(/<script/g) || []).length, 1); assert.ok(html.includes("\\u003c"));
  });
  await test("signature stamps land on the displayed position at every page rotation", async () => {
    const { stampImages } = require("../src/lib/pdf/stamp-images.ts");
    const { degrees } = require("pdf-lib");
    const png = Uint8Array.from(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64"));
    const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
    for (const angle of [0, 90, 180, 270]) {
      const source = await PDFDocument.create(), sheet = source.addPage([600, 400]);
      sheet.setCropBox(50, 20, 500, 300); sheet.setRotation(degrees(angle));
      const out = await stampImages(await source.save(), [{ id: 1, page: 1, x: 0.1, y: 0.2, w: 0.3, h: 0.25, png }]);
      const rendered = await pdfjs.getDocument({ data: out, isEvalSupported: false }).promise, page = await rendered.getPage(1), view = page.getViewport({ scale: 1 });
      // Follow the drawing matrix to the image and compare its displayed corners with the requested box.
      const ops = await page.getOperatorList(), stack = []; let m = view.transform, box;
      ops.fnArray.forEach((fn, i) => {
        if (fn === pdfjs.OPS.save) stack.push(m); else if (fn === pdfjs.OPS.restore) m = stack.pop();
        else if (fn === pdfjs.OPS.transform) m = pdfjs.Util.transform(m, ops.argsArray[i]);
        else if (fn === pdfjs.OPS.paintImageXObject || fn === pdfjs.OPS.paintInlineImageXObject) box = [[0, 0], [1, 1]].map((p) => pdfjs.Util.applyTransform(p, m));
      });
      const [[left, bottom], [right, top]] = box, near = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `rotation ${angle}: ${a} is not ${b}`);
      near(left, 0.1 * view.width); near(right, 0.4 * view.width); near(top, 0.2 * view.height); near(bottom, 0.45 * view.height);
      await rendered.destroy();
    }
  });
  await test("redacted files do not carry a flattened page's text, links, metadata or attachments", async () => {
    const { buildRedactedPdf, interactivePages } = require("../src/lib/pdf/redact.ts");
    const { PDFName, PDFString, StandardFonts } = require("pdf-lib");
    const source = await PDFDocument.create(), font = await source.embedFont(StandardFonts.Helvetica);
    source.setTitle("SECRETTITLE"); await source.attach(Buffer.from("SECRETFILE"), "a.txt", { mimeType: "text/plain" });
    const pages = [0, 1, 2].map(() => source.addPage([300, 200]));
    // Raw content streams, so a leak would be visible in the output bytes.
    pages.forEach((page, i) => { page.node.set(PDFName.of("Contents"), source.context.register(source.context.stream(`BT /F1 12 Tf 20 100 Td (${["KEEPTEXT", "SECRETTEXT", "KEEPLINKED"][i]}) Tj ET`))); page.node.setFontDictionary(PDFName.of("F1"), font.ref); });
    // A private key on an untouched page that points at the redacted page.
    pages[0].node.set(PDFName.of("B"), source.context.obj([pages[1].ref]));
    pages[2].node.set(PDFName.of("Annots"), source.context.obj([source.context.obj({ Type: "Annot", Subtype: "Link", Rect: [0, 0, 9, 9], Dest: [pages[1].ref, PDFName.of("Fit")], Contents: PDFString.of("SECRETNOTE") })]));
    const loaded = await PDFDocument.load(await source.save());
    assert.deepEqual(interactivePages(loaded), [3]);
    const jpeg = Uint8Array.from(Buffer.from("/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAUAB4DASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5/ooooAKKKKACiiigAooooA//2Q==", "base64")), image = { jpeg, width: 300, height: 200 };
    await assert.rejects(buildRedactedPdf(loaded, new Map([[2, image]])), /must be flattened/);
    const bytes = await buildRedactedPdf(loaded, new Map([[2, image], [3, image]]));
    const output = await PDFDocument.load(bytes); assert.equal(output.getPageCount(), 3);
    const { decodePDFRawStream, PDFRawStream } = require("pdf-lib");
    const everything = output.context.enumerateIndirectObjects().map(([, object]) => object instanceof PDFRawStream ? (object.dict.toString() + (object.dict.get(PDFName.of("Subtype")) === PDFName.of("Image") ? "" : Buffer.from(decodePDFRawStream(object).decode()).toString("latin1"))) : object.toString()).join("\n");
    assert.ok(everything.includes("KEEPTEXT")); assert.ok(!/SECRET/.test(everything), "redacted content survived in the output");
  });
  await test("freelance tax estimate matches hand-worked Schedule SE and bracket figures", () => {
    const { estimateFreelanceTax, incomeForTakeHome, incomeTax, TAX_YEARS } = require("../src/lib/freelance-tax.ts");
    const near = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} is not ${b}`);
    const base = { year: 2026, status: "single", income: 80000, expenses: 0, wages: 0, statePercent: 0, qbi: false };
    // 80,000 x 92.35% x 15.3% = 11,303.64; taxable 80,000 - 5,651.82 - 16,100 = 58,248.18.
    const plain = estimateFreelanceTax(base); near(plain.selfEmployment, 11303.64); near(plain.federalIncome, 1240 + 4560 + 0.22 * (58248.18 - 50400));
    // QBI: the lower of 20% of (profit - half SE tax) and 20% of taxable income.
    near(estimateFreelanceTax({ ...base, qbi: true }).qbiDeduction, 0.2 * 58248.18);
    assert.equal(estimateFreelanceTax({ ...base, income: 400 }).selfEmployment, 0);
    // Wages at the wage base leave only the Medicare part; joint filers pay the extra 0.9% above 250,000.
    near(estimateFreelanceTax({ ...base, wages: 184500 }).selfEmployment, 80000 * 0.9235 * 0.029);
    near(estimateFreelanceTax({ ...base, status: "joint", income: 300000 }).additionalMedicare, 0.009 * (277050 - 250000));
    near(incomeTax(700000, TAX_YEARS[2026].brackets.single), 1240 + 4560 + 12166 + 23058 + 17424 + 134531.25 + 0.37 * 59400);
    for (const year of [2026, 2027]) for (const list of Object.values(TAX_YEARS[year].brackets)) assert.ok(list.length === 6 && list.every((v, i) => !i || v > list[i - 1]));
    const need = { year: 2027, status: "head", expenses: 6000, wages: 20000, statePercent: 5, qbi: true };
    near(estimateFreelanceTax({ ...need, income: incomeForTakeHome(60000, need) }).takeHome, 60000);
  });
  console.log(`${checks} production regression groups passed.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
