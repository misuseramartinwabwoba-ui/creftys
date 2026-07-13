import { useState } from 'react';
import { Bell, X, Send } from 'lucide-react';

interface SaveSearchWhatsAppProps {
  searchCriteria?: {
    location?: string;
    propertyType?: string;
    minPrice?: number;
    maxPrice?: number;
  };
  onClose?: () => void;
}

export const SaveSearchWhatsApp = ({ searchCriteria, onClose }: SaveSearchWhatsAppProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [searchName, setSearchName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

  const handleSaveSearch = async () => {
    if (!name || !whatsappNumber) {
      alert('Please enter your name and WhatsApp number');
      return;
    }

    setIsSubmitting(true);

    // Create search criteria message
    const criteria = searchCriteria || {
      location: window.location.search || 'All Uganda',
      propertyType: 'All Types',
      minPrice: 'Any',
      maxPrice: 'Any'
    };

    const message = `🔍 NEW SAVED SEARCH ALERT\n\nName: ${name}\nWhatsApp: ${whatsappNumber}\nSearch Name: ${searchName || 'My Property Search'}\n\nSearch Criteria:\n• Location: ${criteria.location}\n• Property Type: ${criteria.propertyType}\n• Price Range: ${criteria.minPrice} - ${criteria.maxPrice}\n\n⏰ This person wants instant alerts when new properties match their criteria.\n\nPlease contact them within 24 hours.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/256702346848?text=${encodedMessage}`;
    
    // Track the lead
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'save_search_whatsapp',
          name: name,
          phone: whatsappNumber,
          searchCriteria: criteria,
          searchName: searchName,
          timestamp: new Date().toISOString()
        })
      });
    } catch (error) {
      console.error('Failed to save lead:', error);
    }

    // Open WhatsApp
    window.open(whatsappLink, '_blank');
    
    setIsSubmitting(false);
    alert('✅ Search saved! Our team will WhatsApp you within 24 hours with matching properties.');
    handleClose();
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={handleOpen}
        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        <Bell className="w-5 h-5" />
        Save this Search
        <span className="text-xs bg-yellow-400 text-green-900 px-2 py-0.5 rounded-full ml-1">Get Alerts</span>
      </button>

      {/* WhatsApp Popup Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Bell className="w-6 h-6" />
                  <h3 className="text-xl font-bold">Save this Search</h3>
                </div>
                <button onClick={handleClose} className="text-white/80 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-green-100 text-sm mt-2">
                Get WhatsApp alerts when new properties match your criteria
              </p>
            </div>

            {/* Form */}
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="e.g., 0702346848"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">We'll send property alerts here</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Name this Search (Optional)
                </label>
                <input
                  type="text"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="e.g., Kampala Apartments under 200M"
                />
              </div>

              {/* Current Search Criteria Preview */}
              <div className="bg-gray-50 rounded-lg p-3 text-sm">
                <p className="font-semibold text-gray-700 mb-2">Current Search:</p>
                <div className="space-y-1 text-gray-600">
                  <p>📍 Location: {searchCriteria?.location || 'All Uganda'}</p>
                  <p>🏠 Type: {searchCriteria?.propertyType || 'All Properties'}</p>
                  <p>💰 Price: UGX {(searchCriteria?.minPrice || 0).toLocaleString()} - UGX {(searchCriteria?.maxPrice || 0).toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm text-green-800 flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>We'll WhatsApp you instantly when new properties match your search</span>
                </p>
              </div>

              <button
                onClick={handleSaveSearch}
                disabled={isSubmitting}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  'Saving...'
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Save Search & Get WhatsApp Alerts
                  </>
                )}
              </button>

              <p className="text-xs text-center text-gray-500">
                By saving, you agree to receive WhatsApp messages. Message frequency varies.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
