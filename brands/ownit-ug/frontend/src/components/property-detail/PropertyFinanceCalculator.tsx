import { useState } from 'react';
import { Calculator, Landmark } from 'lucide-react';

const formatUGX = (amount: number) => {
  if (amount >= 1e9) return `UGX ${(amount / 1e9).toFixed(1)}B`;
  if (amount >= 1e6) return `UGX ${(amount / 1e6).toFixed(0)}M`;
  return `UGX ${amount.toLocaleString()}`;
};

export const PropertyFinanceCalculator = ({ price, tenureType = 'Freehold' }: { price: number; tenureType?: string }) => {
  const [tab, setTab] = useState<'mortgage' | 'installment'>('mortgage');
  // Ugandan mortgage defaults
  const [mortgageDownPercent, setMortgageDownPercent] = useState(30);
  const [interestRate, setInterestRate] = useState(19.5);
  const [loanTerm, setLoanTerm] = useState(15);
  // Developer installment
  const [installmentDownPercent, setInstallmentDownPercent] = useState(30);
  const [months, setMonths] = useState(24);

  const downPayment = price * mortgageDownPercent / 100;
  const loanAmount = price - downPayment;
  const monthlyInterest = interestRate / 100 / 12;
  const n = loanTerm * 12;
  let monthlyPayment = 0;
  if (loanAmount > 0 && monthlyInterest > 0) {
    monthlyPayment = loanAmount * monthlyInterest * Math.pow(1 + monthlyInterest, n) / (Math.pow(1 + monthlyInterest, n) - 1);
  } else if (loanAmount > 0) {
    monthlyPayment = loanAmount / n;
  }
  const groundRent = price > 500_000_000 ? 50000 : 20000;
  const installmentDown = price * installmentDownPercent / 100;
  const monthlyInstallment = (price - installmentDown) / months;

  const tenureInfo: Record<string, string> = {
    Mailo: 'Mailo (Buganda land system – registered owner)',
    Freehold: 'Freehold (full ownership, rarest)',
    Leasehold: 'Leasehold (99 years common)',
    Customary: 'Customary (kibanja – needs conversion)',
  };
  const tenureHelp = tenureInfo[tenureType] || 'Verify tenure with Ministry of Lands';

  return (
    <div className="bg-white rounded-xl border p-5 space-y-4">
      <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-2 rounded-lg text-sm">
        <Landmark className="w-4 h-4" />
        <span className="font-semibold">Tenure: {tenureType}</span>
        <span className="text-xs text-neutral-500">({tenureHelp})</span>
      </div>
      <h3 className="text-lg font-bold flex items-center gap-2"><Calculator className="w-5 h-5 text-primary-600" /> Financing options</h3>
      <div className="flex gap-2 border-b pb-2">
        <button onClick={() => setTab('mortgage')} className={`px-3 py-1 rounded-full text-sm ${tab === 'mortgage' ? 'bg-primary-600 text-white' : 'bg-neutral-100'}`}>Bank Mortgage</button>
        <button onClick={() => setTab('installment')} className={`px-3 py-1 rounded-full text-sm ${tab === 'installment' ? 'bg-primary-600 text-white' : 'bg-neutral-100'}`}>Developer Installment</button>
      </div>
      {tab === 'mortgage' ? (
        <div className="space-y-3">
          <div><label className="block text-xs font-semibold uppercase">Down Payment ({mortgageDownPercent}%)</label><input type="range" min="10" max="50" step="5" value={mortgageDownPercent} onChange={e => setMortgageDownPercent(Number(e.target.value))} className="w-full" /><span className="text-xs">{formatUGX(downPayment)}</span></div>
          <div><label className="block text-xs font-semibold uppercase">Interest Rate (%)</label><input type="number" step="0.1" value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} className="w-full border rounded-lg p-1" /><p className="text-xs text-neutral-500">Current Bank of Uganda CBR: 9.75% • Banks lend at 18–22%</p></div>
          <div><label className="block text-xs font-semibold uppercase">Loan Term (years)</label><select value={loanTerm} onChange={e => setLoanTerm(Number(e.target.value))} className="w-full border rounded-lg p-1"><option value={10}>10 years</option><option value={15}>15 years (standard)</option><option value={20}>20 years max</option></select></div>
          <div className="bg-primary-50 p-3 rounded-lg"><p className="text-sm">Estimated monthly + ground rent</p><p className="text-2xl font-bold text-primary-700">{formatUGX(Math.round(monthlyPayment + groundRent))}<span className="text-sm font-normal">/month</span></p><p className="text-xs">Ground rent (Busuulu) ~{formatUGX(groundRent)}/month</p><p className="text-xs text-neutral-500 mt-1">*Banks require 30% down, payslip, land title. No US-style property tax.</p></div>
        </div>
      ) : (
        <div className="space-y-3">
          <div><label className="block text-xs font-semibold uppercase">Down Payment ({installmentDownPercent}%)</label><input type="range" min="20" max="50" step="10" value={installmentDownPercent} onChange={e => setInstallmentDownPercent(Number(e.target.value))} className="w-full" /><span className="text-xs">{formatUGX(installmentDown)} upfront</span></div>
          <div><label className="block text-xs font-semibold uppercase">Balance over (months)</label><select value={months} onChange={e => setMonths(Number(e.target.value))} className="w-full border rounded-lg p-1"><option value={12}>12 months</option><option value={24}>24 months (common)</option><option value={36}>36 months</option></select></div>
          <div className="bg-primary-50 p-3 rounded-lg"><p className="text-sm">Monthly installment (0% interest if on time)</p><p className="text-2xl font-bold text-primary-700">{formatUGX(Math.round(monthlyInstallment))}<span className="text-sm font-normal">/month</span></p></div>
        </div>
      )}
      <p className="text-xs text-neutral-500">*Rates are estimates. Bank approval required for mortgages. Developer installments common in Kampala/Wakiso estates.</p>
    </div>
  );
};
