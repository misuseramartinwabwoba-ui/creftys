import type { Location } from '@creftys/location-core';

export interface Place {
  id: string;
  name: string;
  location: Location;
  type: 'restaurant' | 'school' | 'hospital' | 'market' | 'landmark';
}

export class PlacesAPI {
  async getNearbyPlaces(lat: number, lng: number, radiusMeters: number): Promise<Place[]> {
    console.log(`[PlacesAPI] Searching within ${radiusMeters}m of (${lat}, ${lng})`);
    // TODO: integrate with external API or database
    return [];
  }

  async getPlaceDetails(placeId: string): Promise<Place | null> {
    console.log(`[PlacesAPI] Fetching details for ${placeId}`);
    return null;
  }
}
