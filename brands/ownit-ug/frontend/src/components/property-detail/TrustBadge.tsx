import React from 'react';
import { Shield, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

interface TrustBadgeProps {
  type: 'SOIL_TRUTH' | 'TITLE_VERIFIED' | 'HOST_TRUST';
  isVerified?: boolean;
  trustScore?: number;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({ type, isVerified, trustScore }) => {
  const score = typeof trustScore === 'number' && !isNaN(trustScore) ? trustScore : 0;
  const isTrusted = isVerified === true && score >= 70;

  const getColor = () => {
    if (!isVerified) return 'bg-gray-100 text-gray-600 border-gray-200';
    if (score >= 90) return 'bg-green-100 text-green-800 border-green-200';
    if (score >= 70) return 'bg-lime-100 text-lime-800 border-lime-200';
    if (score >= 50) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const getIcon = () => {
    if (!isVerified) return <AlertTriangle className="w-3.5 h-3.5" />;
    if (score >= 70) return <CheckCircle className="w-3.5 h-3.5" />;
    if (score >= 50) return <AlertTriangle className="w-3.5 h-3.5" />;
    return <XCircle className="w-3.5 h-3.5" />;
  };

  const getLabel = () => {
    if (type === 'SOIL_TRUTH') return 'Soil Truth';
    if (type === 'TITLE_VERIFIED') return 'Title Verified';
    return 'Host Trust';
  };

  const getStatusText = () => {
    if (!isVerified) return 'Pending';
    if (score >= 90) return 'Excellent';
    if (score >= 70) return 'Verified';
    if (score >= 50) return 'Moderate';
    return 'Needs Review';
  };

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getColor()}`}>
      {getIcon()}
      <span>{getLabel()}</span>
      {isVerified && score > 0 && (
        <span className="ml-0.5 bg-white/30 rounded-full px-1.5 py-0.5 text-[10px] font-bold">
          {score}%
        </span>
      )}
      <span className="text-[10px] opacity-70">• {getStatusText()}</span>
    </div>
  );
};
