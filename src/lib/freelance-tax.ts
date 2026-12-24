export type FilingStatus = "single" | "joint" | "head";
export type TaxYear = 2026 | 2027;

const RATES = [0.1, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];
/** Income tax: Rev. Proc. 2025-32 (2026) and Rev. Proc. 2026-35 (2027). Wage base: SSA. Brackets are the top of each rate except the last. */
export const TAX_YEARS: Record<TaxYear, { wageBase: number; deduction: Record<FilingStatus, number>; qbiLimit: Record<FilingStatus, number>; brackets: Record<FilingStatus, number[]>; due: string[] }> = {
  2026: {
    wageBase: 184500,
    deduction: { single: 16100, joint: 32200, head: 24150 },
    qbiLimit: { single: 201750, joint: 403500, head: 201750 },
    brackets: {
      single: [12400, 50400, 105700, 201775, 256225, 640600],
      joint: [24800, 100800, 211400, 403550, 512450, 768700],
      head: [17700, 67450, 105700, 201750, 256200, 640600],
    },
    due: ["Apr 15, 2026", "Jun 15, 2026", "Sep 15, 2026", "Jan 15, 2027"],
  },
  2027: {
    wageBase: 192300,
    deduction: { single: 16600, joint: 33200, head: 24925 },
    qbiLimit: { single: 208300, joint: 416600, head: 208300 },
    brackets: {
      single: [12800, 52025, 109125, 208325, 264550, 661375],
      joint: [25600, 104050, 218250, 416650, 529100, 793650],
      head: [18250, 69650, 109100, 208300, 264550, 661350],
    },
    due: ["Apr 15, 2027", "Jun 15, 2027", "Sep 15, 2027", "Jan 18, 2028"],
  },
};
const ADDITIONAL_MEDICARE: Record<FilingStatus, number> = { single: 200000, joint: 250000, head: 200000 };

export interface FreelanceInput {
  year: TaxYear;
  status: FilingStatus;
  income: number;
  expenses: number;
  /** The freelancer's own W-2 wages from another job. */
  wages: number;
  /** Flat estimate for state and local income tax, in percent of profit. */
  statePercent: number;
  qbi: boolean;
}

export function incomeTax(taxable: number, brackets: number[]): number {
  let tax = 0, floor = 0;
  RATES.forEach((rate, i) => {
    const top = brackets[i] ?? Infinity;
    tax += Math.max(0, Math.min(taxable, top) - floor) * rate;
    floor = top;
  });
  return tax;
}

/** Federal tax caused by freelance profit, on top of any wages. An estimate, not a return. */
export function estimateFreelanceTax(input: FreelanceInput) {
  const table = TAX_YEARS[input.year], { status } = input;
  const profit = Math.max(0, input.income - input.expenses), wages = Math.max(0, input.wages);
  const net = profit * 0.9235, owesSe = net >= 400;
  const socialSecurity = owesSe ? 0.124 * Math.min(net, Math.max(0, table.wageBase - wages)) : 0;
  const medicare = owesSe ? 0.029 * net : 0;
  const additionalMedicare = owesSe ? 0.009 * Math.max(0, net - Math.max(0, ADDITIONAL_MEDICARE[status] - wages)) : 0;
  const halfSe = (socialSecurity + medicare) / 2;
  const beforeQbi = Math.max(0, wages + profit - halfSe - table.deduction[status]);
  const qbiAvailable = beforeQbi <= table.qbiLimit[status];
  const qbiDeduction = input.qbi && qbiAvailable ? 0.2 * Math.min(profit - halfSe, beforeQbi) : 0;
  const brackets = table.brackets[status];
  const federalIncome = incomeTax(beforeQbi - qbiDeduction, brackets) - incomeTax(Math.max(0, wages - table.deduction[status]), brackets);
  const selfEmployment = socialSecurity + medicare;
  const federal = selfEmployment + additionalMedicare + federalIncome;
  const state = profit * Math.max(0, input.statePercent) / 100;
  return { profit, selfEmployment, additionalMedicare, halfSe, qbiAvailable, qbiDeduction, federalIncome, federal, state, total: federal + state, takeHome: input.income - input.expenses - federal - state, quarterly: federal / 4 };
}

/** Yearly billings needed to keep `target` after expenses and tax. Null when no realistic amount reaches it. */
export function incomeForTakeHome(target: number, input: Omit<FreelanceInput, "income">): number | null {
  const keeps = (income: number) => estimateFreelanceTax({ ...input, income }).takeHome;
  let low = 0, high = 1e8;
  if (keeps(high) < target) return null;
  for (let i = 0; i < 60; i++) { const mid = (low + high) / 2; if (keeps(mid) < target) low = mid; else high = mid; }
  return high;
}
