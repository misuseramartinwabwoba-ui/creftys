import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type CurrencyCode = 'UGX' | 'USD' | 'GBP' | 'EUR' | 'AED' | 'SAR';

interface CurrencyContextType {
  activeCurrency: CurrencyCode;
  setActiveCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountInUgx: number) => string;
  convertAmount: (amountInUgx: number, toCurrency: CurrencyCode) => number;
}

// Exchange rates (base: UGX)
const EXCHANGE_RATES: Record<CurrencyCode, number> = {
  UGX: 1,
  USD: 0.00027,
  GBP: 0.00021,
  EUR: 0.00025,
  AED: 0.00099,
  SAR: 0.00101,
};

const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  UGX: 'Shs',
  USD: '$',
  GBP: '£',
  EUR: '€',
  AED: 'د.إ',
  SAR: '﷼',
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [activeCurrency, setActiveCurrencyState] = useState<CurrencyCode>('UGX');

  useEffect(() => {
    const saved = localStorage.getItem('ownit_currency') as CurrencyCode;
    if (saved && EXCHANGE_RATES[saved]) {
      setActiveCurrencyState(saved);
    }
  }, []);

  const setActiveCurrency = (code: CurrencyCode) => {
    setActiveCurrencyState(code);
    localStorage.setItem('ownit_currency', code);
  };

  const convertAmount = (amountInUgx: number, toCurrency: CurrencyCode): number => {
    return amountInUgx * EXCHANGE_RATES[toCurrency];
  };

  const formatPrice = (amountInUgx: number): string => {
    const converted = convertAmount(amountInUgx, activeCurrency);
    const symbol = CURRENCY_SYMBOLS[activeCurrency];
    
    if (converted >= 1e9) return `${symbol} ${(converted / 1e9).toFixed(1)}B`;
    if (converted >= 1e6) return `${symbol} ${(converted / 1e6).toFixed(1)}M`;
    if (converted >= 1e3) return `${symbol} ${(converted / 1e3).toFixed(1)}K`;
    return `${symbol} ${converted.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{ activeCurrency, setActiveCurrency, formatPrice, convertAmount }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
