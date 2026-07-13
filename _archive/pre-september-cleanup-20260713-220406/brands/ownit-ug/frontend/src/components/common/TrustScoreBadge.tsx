interface TrustScoreBadgeProps {
  score: number;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

export const TrustScoreBadge = ({ score, size = 'medium', showLabel = true }: TrustScoreBadgeProps) => {
  const getColor = () => {
    if (score >= 90) return 'bg-green-600';
    if (score >= 80) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    if (score >= 60) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getSize = () => {
    switch(size) {
      case 'small': return 'text-xs px-1.5 py-0.5';
      case 'large': return 'text-base px-3 py-1.5';
      default: return 'text-sm px-2 py-1';
    }
  };

  const getLabel = () => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Very Good';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Needs Review';
  };

  return (
    <div className={`inline-flex items-center gap-1 rounded-full ${getColor()} ${getSize()} text-white font-semibold shadow-sm`}>
      <span className="text-yellow-300">★</span>
      <span>{score}%</span>
      {showLabel && <span className="ml-0.5 opacity-90">• {getLabel()}</span>}
    </div>
  );
};
