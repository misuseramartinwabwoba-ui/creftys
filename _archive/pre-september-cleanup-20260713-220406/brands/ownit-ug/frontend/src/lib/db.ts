import Dexie from 'dexie';
export interface Property { id: string; priceUgx: number; type: string; tenureType: string; bedrooms?: number; bathrooms?: number; condition?: string; videoUrl?: string; parcels?: { district: string; geometry?: { lat: number; lng: number }[] }; listingAgentId: string; amenities?: any; tags?: string[]; }
class OwnItDB extends Dexie { properties!: Dexie.Table<Property, string>; constructor() { super('OwnItDB'); this.version(1).stores({ properties: 'id, priceUgx, parcels.district' }); } }
export const db = new OwnItDB();
export async function cacheProperties(properties: Property[]) { await db.properties.bulkPut(properties); }
export async function getCachedProperties() { return await db.properties.toArray(); }
