import { Star, Clock } from 'lucide-react';

export const BrokerProfile = ({ agent }: any) => {
  const whatsappClean = agent.whatsapp?.replace(/^0/, '256') || '';
  return (
    <div className="flex gap-3">
      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-xl">
        {agent.name.charAt(0)}
      </div>
      <div className="flex-1">
        <p className="font-semibold text-neutral-800">{agent.name}</p>
        <div className="flex items-center gap-1 text-xs text-amber-500 mt-0.5"><Star className="w-3 h-3 fill-current" /> {agent.rating || '4.9'} · {agent.sales || '42'} sales</div>
        <p className="text-xs text-neutral-500 flex items-center gap-1 mt-1"><Clock className="w-3 h-3" /> Responds in {agent.responseTime || '14 min'}</p>
        <div className="flex gap-2 mt-2">
          <a href={`tel:${agent.phone}`} className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded">Call</a>
          <a href={`https://wa.me/${whatsappClean}`} target="_blank" className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">WhatsApp</a>
        </div>
      </div>
    </div>
  );
};
