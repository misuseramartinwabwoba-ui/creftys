import { Droplets, Sprout, Sun, CloudRain, Waves, Tractor } from 'lucide-react';

interface FarmlandIntelligenceProps {
  data: any;
}

export const FarmlandIntelligence = ({ data }: FarmlandIntelligenceProps) => {
  const farmland = data?.farmland;
  if (!farmland) return null;

  const { soilType, fertility, rainfallPattern, drySpells, waterSources, irrigationPotential } = farmland;
  if (!soilType && !fertility && !rainfallPattern && !waterSources && !irrigationPotential) return null;

  return (
    <div className="bg-white rounded-xl border p-5 space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Tractor className="w-5 h-5 text-primary-600" />
        Farmland intelligence
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        {soilType && (
          <div className="flex items-start gap-2">
            <Sprout className="w-4 h-4 text-neutral-400 mt-0.5" />
            <div><span className="text-neutral-600">Soil type:</span><br /><span className="font-medium">{soilType}</span></div>
          </div>
        )}
        {fertility && (
          <div className="flex items-start gap-2">
            <Sprout className="w-4 h-4 text-neutral-400 mt-0.5" />
            <div><span className="text-neutral-600">Fertility:</span><br /><span className="font-medium">{fertility}</span></div>
          </div>
        )}
        {rainfallPattern && (
          <div className="flex items-start gap-2">
            <CloudRain className="w-4 h-4 text-neutral-400 mt-0.5" />
            <div><span className="text-neutral-600">Rainfall pattern:</span><br /><span className="font-medium">{rainfallPattern}</span></div>
          </div>
        )}
        {drySpells && (
          <div className="flex items-start gap-2">
            <Sun className="w-4 h-4 text-neutral-400 mt-0.5" />
            <div><span className="text-neutral-600">Dry spells:</span><br /><span className="font-medium">{drySpells}</span></div>
          </div>
        )}
        {waterSources && waterSources.length > 0 && (
          <div className="flex items-start gap-2">
            <Droplets className="w-4 h-4 text-neutral-400 mt-0.5" />
            <div><span className="text-neutral-600">Water sources:</span><br /><span className="font-medium">{waterSources.join(', ')}</span></div>
          </div>
        )}
        {irrigationPotential && (
          <div className="flex items-start gap-2">
            <Waves className="w-4 h-4 text-neutral-400 mt-0.5" />
            <div><span className="text-neutral-600">Irrigation potential:</span><br /><span className="font-medium">{irrigationPotential}</span></div>
          </div>
        )}
      </div>
      <p className="text-xs text-neutral-500">Data aggregated from spatial‑core and community reports.</p>
    </div>
  );
};
