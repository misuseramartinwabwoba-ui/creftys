import React from 'react';
import { Button } from './Button';
import { ChevronRight } from 'lucide-react';

export interface SectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  ctaText?: string;
  ctaLink?: string;
  onCtaClick?: () => void;
  variant?: 'default' | 'gray' | 'white' | 'gradient';
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const variantStyles = {
  default: 'bg-white',
  gray: 'bg-gray-50',
  white: 'bg-white',
  gradient: 'bg-gradient-to-br from-green-50 to-white',
};

const spacingStyles = {
  sm: 'py-12',
  md: 'py-16',
  lg: 'py-20',
  xl: 'py-24',
};

export const Section: React.FC<SectionProps> = ({
  title,
  subtitle,
  children,
  ctaText,
  ctaLink,
  onCtaClick,
  variant = 'default',
  spacing = 'md',
  className = '',
}) => {
  return (
    <section className={`${variantStyles[variant]} ${spacingStyles[spacing]} ${className}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
        </div>
        
        {/* Content */}
        {children}
        
        {/* CTA */}
        {ctaText && (ctaLink || onCtaClick) && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              rightIcon={<ChevronRight className="w-4 h-4" />}
              onClick={() => {
                if (onCtaClick) onCtaClick();
                if (ctaLink) window.location.href = ctaLink;
              }}
            >
              {ctaText}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export const SectionHeader: React.FC<{ title: string; subtitle?: string; className?: string }> = ({
  title,
  subtitle,
  className = '',
}) => (
  <div className={`text-center mb-12 ${className}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{title}</h2>
    {subtitle && <p className="text-gray-600 text-lg max-w-2xl mx-auto">{subtitle}</p>}
    <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
  </div>
);
