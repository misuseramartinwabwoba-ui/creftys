import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Clock, MessageCircle, Loader2, CheckCircle, Share2 } from 'lucide-react';
import { TourBookingForm } from '../../../components/property-detail/TourBookingForm';
import { BrokerProfile } from '../../../components/property-detail/BrokerProfile';

export const PropertySidebar = ({
  priceFormatted,
  isNegotiable,
  viewCount,
  saveCount,
  daysAgo,
  tourSubmitted,
  onTourSubmit,
  infoSubmitted,
  onInfoSubmit,
  contactState,
  agentInfo,
  onContactAgent,
  isSaving,
  isSaved,
  onSave,
  onCopyLink,
  copied,
  waFullUrl,
  leadRoutePending,
  onClaim,
  onReport,
}: any) => {
  const [infoMessage, setInfoMessage] = useState('');
  const [infoContact, setInfoContact] = useState('');

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onInfoSubmit({ message: infoMessage, contact: infoContact });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-5 border">
        <div className="flex items-center flex-wrap gap-2">
          <p className="text-3xl font-bold text-primary-700">{priceFormatted}</p>
          {isNegotiable && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Negotiable</span>}
        </div>
        <hr className="my-4" />
        <div className="flex items-center justify-between text-sm text-neutral-600">
          {viewCount !== undefined && <div className="flex items-center gap-1"><Eye className="w-4 h-4" /> {viewCount} views</div>}
          {saveCount !== undefined && <div className="flex items-center gap-1"><Heart className="w-4 h-4" /> {saveCount} saves</div>}
          {daysAgo !== undefined && <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> {daysAgo} days ago</div>}
        </div>
      </div>

      <div id="book-tour-section" className="bg-white rounded-xl shadow-md p-5 border">
        <h3 className="font-semibold text-lg mb-2">Request a Tour</h3>
        <TourBookingForm onSubmit={onTourSubmit} submitted={tourSubmitted} />
      </div>

      <div className="bg-white rounded-xl shadow-md p-5 border">
        <h3 className="font-semibold text-lg mb-2">Request more information</h3>
        {infoSubmitted ? (
          <div className="text-green-600 text-sm">✅ Your request has been sent.</div>
        ) : (
          <form onSubmit={handleInfoSubmit} className="space-y-3">
            <textarea placeholder="What would you like to know?" rows={2} required className="w-full border rounded-lg p-2 text-sm" value={infoMessage} onChange={e => setInfoMessage(e.target.value)} />
            <input type="text" placeholder="Your email or WhatsApp number *" required className="w-full border rounded-lg p-2 text-sm" value={infoContact} onChange={e => setInfoContact(e.target.value)} />
            <button type="submit" className="w-full bg-neutral-700 hover:bg-neutral-800 text-white py-2 rounded-lg font-semibold">Send request</button>
          </form>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-md p-5 border">
        <h3 className="font-semibold text-lg mb-2">Contact Agent</h3>
        {contactState === 'routing' ? (
          <div className="flex items-center gap-2"><Loader2 className="animate-spin w-4 h-4" /> Finding the best agent...</div>
        ) : contactState === 'assigned' && agentInfo ? (
          <BrokerProfile agent={agentInfo} />
        ) : (
          <div><button onClick={onContactAgent} disabled={leadRoutePending} className="mt-3 w-full bg-primary-600 text-white py-2 rounded-lg font-semibold disabled:opacity-50">Contact Agent</button></div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button onClick={onSave} disabled={isSaving} aria-label="Save property" className={`py-2.5 rounded-lg font-semibold border flex items-center justify-center gap-1 text-sm ${isSaved ? 'bg-primary-100 border-primary-600 text-primary-700' : 'border-neutral-300 text-neutral-700 hover:bg-neutral-50'}`}>
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} /><span>{isSaved ? 'Saved' : 'Save'}</span>
        </button>
        <button onClick={onCopyLink} aria-label="Share property" className="py-2.5 rounded-lg border border-neutral-300 text-neutral-700 hover:bg-neutral-50 font-semibold flex items-center justify-center gap-1 text-sm">
          {copied ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}<span>{copied ? 'Copied!' : 'Share'}</span>
        </button>
        <button onClick={() => window.open(waFullUrl, '_blank')} aria-label="WhatsApp agent" className="bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-semibold flex items-center justify-center gap-1 text-sm">
          <MessageCircle className="w-4 h-4 fill-current" /><span>WhatsApp</span>
        </button>
      </div>

      <div className="flex gap-2 mt-2">
        <button onClick={onClaim} className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 py-2 rounded-lg text-sm font-semibold">Claim property</button>
        <button onClick={onReport} className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 py-2 rounded-lg text-sm font-semibold">Report listing</button>
      </div>
    </div>
  );
};
