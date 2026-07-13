import { useState } from 'react';
import { PlacesAPI } from '@creftys/places-api';
import type { Place } from '@creftys/places-api';

const placesAPI = new PlacesAPI();

function App() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    const results = await placesAPI.getNearbyPlaces(0.3136, 32.5811, 1000);
    setPlaces(results);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">UG SpaceS</h1>
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {loading ? 'Loading...' : 'Find Nearby Spaces'}
      </button>
      <ul className="mt-4 space-y-2">
        {places.map(place => (
          <li key={place.id} className="border p-3 rounded bg-white shadow">
            <strong>{place.name}</strong> – {place.type}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
