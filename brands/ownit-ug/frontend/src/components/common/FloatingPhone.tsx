import { Phone } from 'lucide-react';

export const FloatingPhone = () => {
  const handleCall = () => {
    window.location.href = 'tel:+256702346848';
  };

  return (
    <div className="fixed bottom-20 left-4 z-50 md:bottom-6">
      <button
        onClick={handleCall}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6" />
      </button>
    </div>
  );
};

export default FloatingPhone;
