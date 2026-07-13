import { useNavigate } from 'react-router-dom';
import buyImg from '../../assets/mobile/buy-home.jpg';
import rentImg from '../../assets/mobile/rent-home.jpg';
import sellImg from '../../assets/mobile/sell-property.jpg';
export function MobileIntentCards() {
  const navigate = useNavigate();
  const cards = [
    { title: 'Buy a Home', desc: 'Find verified homes, land and investment opportunities.', intent: 'buy', img: buyImg },
    { title: 'Rent a Home', desc: 'Discover trusted rental listings across Uganda.', intent: 'rent', img: rentImg },
    { title: 'Sell Property', desc: 'Reach serious buyers through verified listings.', intent: 'sell', img: sellImg },
  ];
  return (
    <div className="mx-4 space-y-6 my-8">
      {cards.map(card => (
        <div key={card.title} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
          <img src={card.img} alt={card.title} className="w-full h-44 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
            <p className="text-slate-500 text-sm mt-1">{card.desc}</p>
            <button onClick={() => navigate(`/search?intent=${card.intent}`)} className="mt-4 text-green-600 font-medium">
              Start Searching →
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
