import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

export const FloatingWhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  const handleSendWhatsApp = () => {
    const whatsappMessage = `Hi OwnIt UG! I'm interested in properties. ${message ? message : "I'd like to speak with an agent."}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/256702346848?text=${encodedMessage}`, '_blank');
    
    // Track lead
    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'whatsapp_floating',
        phone: phoneNumber,
        message: message,
        timestamp: new Date().toISOString()
      })
    }).catch(console.error);
    
    setIsOpen(false);
    setPhoneNumber('');
    setMessage('');
  };

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      ) : (
        <div className="bg-white rounded-lg shadow-xl w-80 p-4 animate-in slide-in-from-bottom-5">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-900">Chat on WhatsApp</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700">
              <X className="w-4 h-4" />
            </button>
          </div>
          <input
            type="tel"
            placeholder="Your WhatsApp number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded mb-2 text-sm"
          />
          <textarea
            placeholder="What property are you looking for?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded mb-3 text-sm"
            rows={3}
          />
          <button
            onClick={handleSendWhatsApp}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded font-semibold text-sm"
          >
            Send WhatsApp Message
          </button>
        </div>
      )}
    </div>
  );
};

export default FloatingWhatsApp;
