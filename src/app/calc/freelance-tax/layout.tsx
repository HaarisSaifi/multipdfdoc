import type { Metadata } from "next";
import { HowToJsonLd } from "@/components/seo/JsonLd";
import { ToolBreadcrumb } from "@/components/seo/ToolBreadcrumb";
import { ValueWrapper } from "@/components/seo/ValueWrapper";
import { toolSources } from "@/content/tool-supplements";

const title = "Freelance Hourly Rate & 1099 Tax Calculator (2026–2027)";
const description = "Find the hourly rate that covers self-employment tax and expenses, or estimate federal tax and quarterly payments on 1099 income for 2026 and 2027.";
const steps = [
  "Choose What should I charge to find a rate, or What will I owe to estimate tax on income you already know.",
  "Enter your take-home goal or your 1099 income, then your yearly business expenses.",
  "For a rate, add the hours you can bill each week and the weeks you work each year.",
  "Add any W-2 wages of your own, your state tax rate, filing status and tax year.",
  "Read the rate or tax, and set aside the quarterly amount shown.",
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://multipdfdoc.com/calc/freelance-tax" },
  openGraph: { title, description, url: "https://multipdfdoc.com/calc/freelance-tax" },
};

export default function FreelanceTaxLayout({ children }: { children: React.ReactNode }) {
  return <><ToolBreadcrumb name="Freelance rate & 1099 tax calculator" href="/calc/freelance-tax" /><HowToJsonLd name="How to calculate a freelance hourly rate and 1099 tax" steps={steps} />{children}<div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10"><ValueWrapper
    sources={toolSources["calc/freelance-tax"]}
    lastUpdated="December 24, 2026"
    title="How the Freelance Rate and 1099 Tax Estimate Works"
    subtitle="The federal figures used, the order of the steps, and what the estimate leaves out."
    howToSteps={steps}
    sections={[
      {
        heading: "Self-employment tax comes first",
        content: `If you work for yourself in the United States, you pay both halves of Social Security and Medicare. The rate is 15.3%: 12.4% for Social Security and 2.9% for Medicare. It applies to 92.35% of your profit, and only if those net earnings reach $400 for the year.

The Social Security part stops at a yearly limit: $184,500 for 2026 and $192,300 for 2027. If you also have a job, your W-2 wages use up that limit first. That is why the calculator asks for your own wages, not a spouse’s. Above $200,000 of combined earnings, or $250,000 for married couples filing jointly, an extra 0.9% Medicare tax applies.`
      },
      {
        heading: "Then income tax on what is left",
        content: `The calculator takes off half of your self-employment tax, the standard deduction for your filing status and, if you leave the box ticked, the 20% qualified business income deduction. It then applies the federal brackets for the year you pick.

If you enter W-2 wages, the tax shown is only the extra tax caused by your freelance work. Your wages fill the lower brackets first, so freelance income on top of a salary is often taxed at a higher rate than people expect.

The business income deduction is limited to 20% of taxable income. Above a taxable income of $201,750 for 2026 or $208,300 for 2027 (double for joint returns), more rules apply that depend on your trade and payroll. Past that point the calculator leaves the deduction out and tells you, so it does not understate your tax.`
      },
      {
        heading: "Why the rate uses billable hours",
        content: `Quotes, admin, marketing and learning take time that no client pays for. If you divide your goal by every hour you work, your rate will be too low from the first day. Enter only the hours you can put on an invoice, and take holidays and sick days out of the weeks.

Example: you want to keep $60,000 in 2027, you spend $6,000 a year on the business, you file as single and your state tax is about 5%. With 25 billable hours a week for 46 weeks, you need to bill about $86,800, which is $76 an hour. If you could only bill 20 hours a week, the rate would be $95. The hours matter more than any tax setting on the page.`
      },
      {
        heading: "Quarterly payments",
        content: `Clients do not withhold tax from 1099 payments. If you expect to owe $1,000 or more, the IRS generally wants payments during the year. For 2027 income they are due on April 15, June 15 and September 15, 2027, and January 18, 2028. The last payment for 2026 is due on January 15, 2027.

The calculator divides your estimated federal tax by four. You can usually avoid a penalty by paying at least 90% of this year’s tax or 100% of last year’s tax, whichever is smaller. Different rules apply to higher incomes and to farmers and fishermen. State payments follow the state’s own schedule.`
      },
      {
        heading: "What the estimate leaves out",
        content: `This is a planning tool. It does not include tax credits, itemized deductions, the health insurance or retirement deductions, a spouse’s income, investment income, S corporation rules or special city taxes. The state figure is a flat percentage that you supply, not a state tax return. The 1099 threshold does not appear in the sums, because income is taxable whether or not you receive a form.

Use the result to set a price and a savings habit. Use tax software or a tax professional to file. Your entries stay in the page and disappear when you close it.`
      },
    ]}
    formula={{
      title: "Self-employment tax and hourly rate",
      formula: "SE tax = profit × 0.9235 × 0.153   |   Hourly rate = income needed ÷ (billable hours per week × weeks per year)",
      explanation: "The first formula applies below the Social Security limit. Income needed is the amount that leaves your take-home goal after expenses, federal tax and your state estimate. Because tax rises with income, the calculator finds it by testing amounts until the take-home matches, then rounds the rate up to the next dollar."
    }}
    tableTitle="Federal figures used in this calculator"
    tableHeaders={["Figure", "2026", "2027"]}
    tableRows={[
      ["Self-employment tax rate", "15.3%", "15.3%"],
      ["Social Security limit", "$184,500", "$192,300"],
      ["Standard deduction, single", "$16,100", "$16,600"],
      ["Standard deduction, joint", "$32,200", "$33,200"],
      ["Standard deduction, head of household", "$24,150", "$24,925"],
      ["Full 20% business deduction up to (single)", "$201,750", "$208,300"],
      ["22% bracket starts at (single)", "$50,400", "$52,025"],
    ]}
    faqs={[
      { question: "How much tax do I pay on $80,000 of 1099 profit?", answer: "For a single filer in 2027 with no other income, the estimate is about $11,300 of self-employment tax and $5,300 of federal income tax, or roughly $16,600 in total. State tax is extra. Your result changes with expenses, filing status and other wages." },
      { question: "Is self-employment tax charged on income or profit?", answer: "On profit. Business expenses come off first, and then 92.35% of what is left is taxed. Keeping receipts lowers both self-employment tax and income tax." },
      { question: "Why does my W-2 salary change the freelance tax?", answer: "Your wages count toward the Social Security limit and fill the lower income tax brackets first. Freelance income is then taxed from the bracket where your wages stop." },
      { question: "Can I use this outside the United States?", answer: "The tax part is only for US federal rules. You can still use the billable hours method: set expenses to include your own estimated tax, and set state tax to 0. The self-employment tax shown would not apply to you." },
      { question: "Are my numbers saved or sent anywhere?", answer: "No. The sums run in your browser, and nothing you type is stored or sent." },
    ]}
  /></div></>;
}
