export function CreftysPayLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={className} fill="none">
      <circle cx="50" cy="50" r="48" fill="#1A56DB" stroke="#C5960C" strokeWidth="2" />
      <text x="32" y="68" fontSize="48" fontWeight="bold" fill="white" fontFamily="Arial">C</text>
      <text x="58" y="68" fontSize="38" fontWeight="bold" fill="#C5960C" fontFamily="Arial">P</text>
      <text x="42" y="88" fontSize="14" fill="#C5960C" fontWeight="bold" fontFamily="Arial">UGX</text>
    </svg>
  );
}
