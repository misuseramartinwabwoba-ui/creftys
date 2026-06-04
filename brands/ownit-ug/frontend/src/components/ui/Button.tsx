import React from 'react';
import { Loader2 } from 'lucide-react';
import { designTokens } from '../../styles/design-tokens';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantStyles = {
  primary: {
    base: 'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white shadow-sm',
    disabled: 'bg-green-400 cursor-not-allowed',
  },
  secondary: {
    base: 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-sm',
    disabled: 'bg-blue-400 cursor-not-allowed',
  },
  accent: {
    base: 'bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white shadow-sm',
    disabled: 'bg-purple-400 cursor-not-allowed',
  },
  outline: {
    base: 'border-2 border-green-600 text-green-600 hover:bg-green-50 active:bg-green-100',
    disabled: 'border-green-300 text-green-300 cursor-not-allowed',
  },
  ghost: {
    base: 'text-gray-700 hover:bg-gray-100 active:bg-gray-200',
    disabled: 'text-gray-300 cursor-not-allowed',
  },
  danger: {
    base: 'bg-red-600 hover:bg-red-700 active:bg-red-800 text-white shadow-sm',
    disabled: 'bg-red-400 cursor-not-allowed',
  },
  success: {
    base: 'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white shadow-sm',
    disabled: 'bg-green-400 cursor-not-allowed',
  },
};

const sizeStyles = {
  xs: 'px-2.5 py-1.5 text-xs',
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
  xl: 'px-6 py-3.5 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];
  
  return (
    <button
      className={`
        ${variantStyle.base}
        ${sizeStyle}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? variantStyle.disabled : ''}
        inline-flex items-center justify-center gap-2
        font-semibold rounded-lg
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500
        disabled:opacity-50 disabled:cursor-not-allowed
        active:scale-95 transform
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {!loading && leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
};
