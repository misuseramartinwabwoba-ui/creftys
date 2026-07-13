import { MessageCircle, Phone } from 'lucide-react';

export function FloatingContactButtons() {
  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3 md:hidden">
      <a
        href="https://wa.me/256700123456?text=Hi%20OwnIt%20UG%2C%20I%20need%20help%20with%20a%20property"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:bg-green-700 transition-all hover:scale-110 active:scale-95"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>
      <a
        href="tel:+256312123456"
        className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all hover:scale-110 active:scale-95"
        aria-label="Call"
      >
        <Phone className="w-6 h-6 text-white" />
      </a>
    </div>
  );
}

export default FloatingContactButtons;
