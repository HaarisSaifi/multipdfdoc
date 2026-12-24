"use client";

import React, { useState } from "react";
import { Calculator, CheckCircle2 } from "lucide-react";
import { AdPlaceholder } from "@/components/ads/AdPlaceholder";
import { estimateFreelanceTax, incomeForTakeHome, TAX_YEARS, type FilingStatus, type TaxYear } from "@/lib/freelance-tax";

const usd = (value: number) => (Math.abs(value) < 0.5 ? 0 : value).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Field({ label, hint, value, onChange, max, prefix, suffix }: { label: string; hint?: string; value: string; onChange: (value: string) => void; max: number; prefix?: string; suffix?: string }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-bold text-slate-800">{label}</span>
      <span className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900">
        {prefix && <span aria-hidden="true" className="text-slate-500">{prefix}</span>}
        <input type="number" inputMode="decimal" min={0} max={max} value={value} onChange={(e) => onChange(e.target.value)} className="w-full min-w-0 bg-transparent" />
        {suffix && <span aria-hidden="true" className="text-slate-500 text-xs whitespace-nowrap">{suffix}</span>}
      </span>
      {hint && <span className="block text-[11px] text-slate-600">{hint}</span>}
    </label>
  );
}

export default function FreelanceTaxPage() {
  const [goal, setGoal] = useState<"rate" | "tax">("rate");
  const [year, setYear] = useState<TaxYear>(2027);
  const [status, setStatus] = useState<FilingStatus>("single");
  const [amount, setAmount] = useState({ rate: "60000", tax: "85000" });
  const [expenses, setExpenses] = useState("6000");
  const [wages, setWages] = useState("0");
  const [state, setState] = useState("5");
  const [hours, setHours] = useState("25");
  const [weeks, setWeeks] = useState("46");
  const [qbi, setQbi] = useState(true);

  const limits: [string, number][] = [[amount[goal], 1e7], [expenses, 1e7], [wages, 1e7], [state, 20], ...(goal === "rate" ? [[hours, 100], [weeks, 52]] as [string, number][] : [])];
  const valid = limits.every(([text, max]) => text.trim() !== "" && Number(text) >= 0 && Number(text) <= max) && (goal === "tax" || (Number(hours) > 0 && Number(weeks) > 0));
  const base = { year, status, expenses: Number(expenses), wages: Number(wages), statePercent: Number(state), qbi };
  const income = !valid ? null : goal === "tax" ? Number(amount.tax) : incomeForTakeHome(Number(amount.rate), base);
  const result = income === null ? null : estimateFreelanceTax({ ...base, income });
  const rate = income === null ? 0 : Math.ceil(income / (Number(hours) * Number(weeks)));

  const rows: [string, number][] = result && income !== null ? [
    ["Freelance income", income],
    ["Business expenses", -base.expenses],
    ["Self-employment tax", -result.selfEmployment],
    ...(result.additionalMedicare > 0 ? [["Additional Medicare tax", -result.additionalMedicare] as [string, number]] : []),
    ["Federal income tax", -result.federalIncome],
    ["State tax (your estimate)", -result.state],
  ] : [];
  const pill = (on: boolean) => `py-2 px-3 rounded-xl border text-xs font-semibold whitespace-nowrap ${on ? "bg-violet-600 text-white border-violet-600" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`;

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-800 border border-violet-200/80 shadow-sm"><Calculator className="w-3.5 h-3.5 text-violet-600" /><span>US federal figures for 2026 and 2027</span></div>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight">Freelance Rate &amp; 1099 Tax Calculator</h1>
        <p className="text-slate-600 text-sm leading-relaxed">Find the hourly rate that covers your taxes and expenses, or estimate what you owe on 1099 income. Your numbers stay in this browser tab.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bubble-card p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button type="button" aria-pressed={goal === "rate"} onClick={() => setGoal("rate")} className={pill(goal === "rate")}>What should I charge?</button>
            <button type="button" aria-pressed={goal === "tax"} onClick={() => setGoal("tax")} className={pill(goal === "tax")}>What will I owe?</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label={goal === "rate" ? "Take-home pay you want per year" : "1099 income per year"} hint={goal === "rate" ? "After expenses and tax" : "Total billed, before expenses"} prefix="$" value={amount[goal]} max={1e7} onChange={(v) => setAmount({ ...amount, [goal]: v })} />
            <Field label="Business expenses per year" hint="Software, equipment, insurance" prefix="$" value={expenses} max={1e7} onChange={setExpenses} />
            {goal === "rate" && <Field label="Billable hours per week" hint="Leave out admin and sales time" value={hours} max={100} suffix="hours" onChange={setHours} />}
            {goal === "rate" && <Field label="Working weeks per year" hint="52 minus holidays and sick days" value={weeks} max={52} suffix="weeks" onChange={setWeeks} />}
            <Field label="Your W-2 wages, if any" hint="From your own job, not a spouse’s" prefix="$" value={wages} max={1e7} onChange={setWages} />
            <Field label="State and local income tax" hint="Use 0 in a state with no income tax" value={state} max={20} suffix="%" onChange={setState} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block space-y-1.5"><span className="text-xs font-bold text-slate-800">Filing status</span>
              <select value={status} onChange={(e) => setStatus(e.target.value as FilingStatus)} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900"><option value="single">Single</option><option value="joint">Married filing jointly</option><option value="head">Head of household</option></select>
            </label>
            <div role="group" aria-label="Tax year" className="space-y-1.5"><p className="text-xs font-bold text-slate-800">Tax year</p>
              <div className="grid grid-cols-2 gap-2">{([2026, 2027] as TaxYear[]).map((y) => <button key={y} type="button" aria-pressed={year === y} onClick={() => setYear(y)} className={pill(year === y)}>{y}</button>)}</div>
            </div>
          </div>
          <label className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"><input type="checkbox" checked={qbi} onChange={(e) => setQbi(e.target.checked)} className="mt-0.5 accent-violet-600" /><span>Apply the 20% qualified business income deduction. Most sole proprietors under the income limit qualify.</span></label>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bubble-card p-6 sm:p-8 space-y-5" aria-live="polite">
            {!result ? <p className="text-sm text-slate-600">{valid ? "No realistic income reaches that take-home amount. Lower the target or the expenses." : "Fill in every field with a positive number. State tax can be up to 20%, and hours and weeks must be above zero."}</p> : (<>
              <div className="text-center">
                <p className="text-xs font-mono font-bold uppercase text-slate-500 tracking-wider">{goal === "rate" ? "Minimum hourly rate" : "Estimated total tax"}</p>
                <p className="mt-2 text-5xl font-display font-extrabold text-slate-900 tracking-tight">{goal === "rate" ? `$${rate.toLocaleString("en-US")}` : usd(result.total)}</p>
                <p className="mt-2 text-xs text-slate-600">{goal === "rate" ? `for ${(Number(hours) * Number(weeks)).toLocaleString("en-US")} billable hours a year` : `${result.profit ? ((result.total / result.profit) * 100).toFixed(1) : "0.0"}% of your profit`}</p>
              </div>
              <dl className="text-xs text-slate-700 space-y-2">
                {rows.map(([label, value]) => <div key={label} className="flex justify-between gap-3"><dt>{label}</dt><dd className="font-mono font-bold text-slate-900">{usd(value)}</dd></div>)}
                <div className="flex justify-between gap-3 border-t border-slate-200 pt-2 text-sm font-bold text-slate-900"><dt>You keep</dt><dd className="font-mono text-emerald-700">{usd(result.takeHome)}</dd></div>
              </dl>
              {qbi && !result.qbiAvailable && <p className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">Your taxable income is above the QBI limit, where extra rules apply. This estimate leaves the deduction out, so your real tax may be lower.</p>}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                <p className="font-bold text-slate-900">Set aside {usd(result.quarterly)} per federal quarterly payment</p>
                <p>{TAX_YEARS[year].due.join(" · ")}</p>
              </div>
              <a href="/invoice" className="w-full py-3 text-sm btn-bubble btn-bubble-violet whitespace-nowrap">{goal === "rate" ? "Bill at this rate: free PDF invoice →" : "Create a free PDF invoice →"}</a>
            </>)}
            <p className="text-[11px] text-slate-600 flex items-start gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /><span>Planning estimate, not tax advice. It leaves out credits, itemized deductions and a spouse’s income.</span></p>
          </div>
          <AdPlaceholder slot="sidebar-ad" format="rectangle" />
        </div>
      </div>
    </div>
  );
}
