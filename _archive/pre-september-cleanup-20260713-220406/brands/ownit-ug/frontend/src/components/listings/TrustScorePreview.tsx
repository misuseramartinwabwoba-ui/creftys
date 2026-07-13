import { ShieldCheck } from 'lucide-react';

interface TrustScoreProps {
  score: number; // 0‑100
}

export default function TrustScorePreview({ score }: TrustScoreProps) {
  let color = 'bg-slate-300';
  let level = 'Low';
  if (score >= 70) { color = 'bg-green-500'; level = 'High'; }
  else if (score >= 40) { color = 'bg-amber-400'; level = 'Medium'; }

  return (
    <div className="bg-white border rounded-xl p-4 flex items-center gap-4">
      <div className="flex-shrink-0">
        <ShieldCheck className={`w-8 h-8 ${score >= 70 ? 'text-green-500' : score >= 40 ? 'text-amber-500' : 'text-slate-400'}`} />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-slate-700">Trust Score</span>
          <span className="text-sm font-bold text-slate-900">{score}/100</span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${score}%` }} />
        </div>
        <p className="text-xs text-slate-500 mt-1">Level: {level}</p>
      </div>
    </div>
  );
}