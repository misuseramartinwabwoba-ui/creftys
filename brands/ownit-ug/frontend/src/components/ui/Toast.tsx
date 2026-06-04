import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ToastProps {
  message: string;
  onUndo?: () => void;
  onDismiss: () => void;
  duration?: number; // ms
}

export default function Toast({ message, onUndo, onDismiss, duration = 5000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [onDismiss, duration]);

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 z-50 animate-in slide-in-from-bottom-2 duration-200">
      <span className="text-sm">{message}</span>
      {onUndo && (
        <button
          type="button"
          onClick={onUndo}
          className="text-[#C5960C] font-medium text-sm hover:underline"
        >
          Undo
        </button>
      )}
      <button
        type="button"
        onClick={onDismiss}
        className="p-1 hover:bg-white/10 rounded"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}