import { useState } from 'react';
import { Calculator, Wallet, Clock, CheckCircle, XCircle, AlertCircle, MessageCircle, Phone } from 'lucide-react';

export function InstallmentCalculator() {
  const [price, setPrice] = useState(100000000);
  const [cashAvailable, setCashAvailable] = useState(60000000);
  const [requestedMonths, setRequestedMonths] = useState(6);
  
  const remaining = price - cashAvailable;
  const monthlyPayment = remaining / requestedMonths;
  const downPaymentPercent = (cashAvailable / price) * 100;
  
  const isEligible = downPaymentPercent >= 50;
  const isIdeal = downPaymentPercent >= 70;
  
  const formatMoney = (value: number) => value.toLocaleString();
  
  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6">
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-slate-900">Installment Calculator</h3>
        <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Uganda Model</span>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm text-slate-600 block mb-1">Property Price (UGX)</label>
          <input 
            type="text" 
            value={formatMoney(price)} 
            onChange={(e) => setPrice(Number(e.target.value.replace(/,/g, '')))}
            className="w-full border rounded-xl px-4 py-2 text-lg font-semibold"
          />
        </div>
        
        <div>
          <label className="text-sm text-slate-600 block mb-1">Cash You Have (UGX)</label>
          <input 
            type="text" 
            value={formatMoney(cashAvailable)} 
            onChange={(e) => setCashAvailable(Number(e.target.value.replace(/,/g, '')))}
            className="w-full border rounded-xl px-4 py-2 text-lg font-semibold"
          />
          <div className="mt-1 text-xs text-slate-400">Ugandan buyers typically pay 50-70% upfront</div>
        </div>
        
        <div>
          <label className="text-sm text-slate-600 block mb-1">Requested Term (months)</label>
          <select 
            value={requestedMonths} 
            onChange={(e) => setRequestedMonths(Number(e.target.value))}
            className="w-full border rounded-xl px-4 py-2"
          >
            <option value={1}>1 month</option>
            <option value={2}>2 months</option>
            <option value={3}>3 months</option>
            <option value={4}>4 months</option>
            <option value={5}>5 months</option>
            <option value={6}>6 months</option>
          </select>
          <p className="text-xs text-slate-400 mt-1">Most Ugandan owners prefer 1-6 months</p>
        </div>
        
        <div className="bg-slate-50 rounded-xl p-4 space-y-3">
          <div className="flex justify-between">
            <span className="text-slate-600">Down Payment</span>
            <span className="font-semibold">{formatMoney(cashAvailable)} UGX</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Down Payment %</span>
            <span className={`font-semibold ${downPaymentPercent >= 50 ? 'text-green-600' : 'text-red-600'}`}>
              {downPaymentPercent.toFixed(0)}%
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Remaining Balance</span>
            <span className="font-semibold text-amber-600">{formatMoney(remaining)} UGX</span>
          </div>
          <div className="flex justify-between pt-2 border-t">
            <span className="text-slate-600">Monthly Payment ({requestedMonths} months)</span>
            <span className="font-bold text-blue-600">{formatMoney(monthlyPayment)} UGX</span>
          </div>
        </div>
        
        {/* Owner Decision Simulation */}
        <div className={`rounded-xl p-4 ${isIdeal ? 'bg-green-50 border border-green-200' : isEligible ? 'bg-amber-50 border border-amber-200' : 'bg-red-50 border border-red-200'}`}>
          <div className="flex items-start gap-3">
            {isIdeal ? (
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            ) : isEligible ? (
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-semibold">
                {isIdeal ? 'High Chance of Owner Approval' : isEligible ? 'Possible - Negotiate with Owner' : 'Low Chance - Need Larger Down Payment'}
              </p>
              <p className="text-sm text-slate-600 mt-1">
                {isIdeal 
                  ? '70%+ down payment gives you strong negotiating power. Most owners will accept.'
                  : isEligible 
                    ? '50-70% down payment meets minimum. Owner may request faster payment or higher price.'
                    : 'Ugandan owners typically require 50-70% upfront. Consider increasing your down payment.'}
              </p>
            </div>
          </div>
        </div>
        
        <button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2">
          <MessageCircle className="w-4 h-4" /> Contact Owner to Negotiate
        </button>
        <p className="text-xs text-slate-400 text-center">Owners set their own terms. Discuss payment schedule directly.</p>
      </div>
    </div>
  );
}

export default InstallmentCalculator;
