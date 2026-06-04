export function PaymentMethods() {
  return (
    <div className="flex flex-wrap items-center gap-2 mt-2">
      <div className="flex items-center gap-1.5 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-[10px] font-medium border border-yellow-300">
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 13c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z"/></svg>
        MTN MoMo
      </div>
      <div className="flex items-center gap-1.5 bg-red-100 text-red-800 px-2 py-1 rounded-full text-[10px] font-medium border border-red-300">
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
        Airtel Money
      </div>
      <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-[10px] font-medium border border-blue-200">
        <div className="flex -space-x-1"><div className="w-3 h-3 bg-orange-500 rounded-full"></div><div className="w-3 h-3 bg-red-500 rounded-full"></div></div>
        Mastercard
      </div>
    </div>
  );
}
