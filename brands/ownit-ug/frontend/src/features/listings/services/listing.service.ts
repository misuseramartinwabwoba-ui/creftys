import imageCompression from 'browser-image-compression';

const API = import.meta.env.VITE_API_URL || '/api';
const USE_REAL = import.meta.env.VITE_USE_REAL_API === 'true';

export interface CreateListingInput {
  transactionType: string;
  propertyCategory: string;
  title: string;
  district: string;
  subCounty?: string;
  parish?: string;
  zone?: string;
  landmark?: string;
  latitude?: string;
  longitude?: string;
  priceUgx: number;
  currency?: string;
  description: string;
  bookingDepositEnabled?: boolean;
  bookingDepositAmount?: number;
  bookingDepositDays?: number;
  instalmentEnabled?: boolean;
  instalmentPercent?: number;
  instalmentMonths?: number;
  agentName: string;
  agentPhone: string;
  extra?: Record<string, any>;
  images: File[];
  videos?: File[];
  documents?: File[];
  wifiAvailable: boolean | null;
}

async function getUploadUrl(file: File): Promise<{ url: string; key: string }> {
  if (!USE_REAL) {
    return { url: `mock-upload-${file.name}`, key: `mock-key-${Date.now()}` };
  }
  const name = file.name.replace(/\s+/g, '-').toLowerCase();
  const res = await fetch(`${API}/upload-url?type=${encodeURIComponent(file.type)}&name=${encodeURIComponent(name)}`);
  if (!res.ok) throw new Error('Failed to get upload URL');
  return res.json();
}

async function uploadFile(file: File): Promise<string> {
  let f = file;
  if (file.type.startsWith('image/')) {
    const compressed = await imageCompression(file, { maxSizeMB: 1, maxWidthOrHeight: 1280, useWebWorker: true });
    f = new File([compressed], file.name.replace(/\s+/g, '-').toLowerCase(), { type: file.type });
  }
  const { url, key } = await getUploadUrl(f);
  if (USE_REAL) {
    const uploadRes = await fetch(url, { method: 'PUT', body: f });
    if (!uploadRes.ok) throw new Error(`Upload failed for ${f.name}`);
  } else {
    await new Promise(r => setTimeout(r, 200));
  }
  return key;
}

export const listingService = {
  async create(payload: CreateListingInput) {
    // Upload files
    const imageKeys = await Promise.all(payload.images.map(uploadFile));
    const videoKeys = payload.videos ? await Promise.all(payload.videos.map(uploadFile)) : [];
    const documentKeys = payload.documents ? await Promise.all(payload.documents.map(uploadFile)) : [];

    // Build payload matching CreatePropertyDTO
    const jsonPayload: any = {
      type: payload.propertyCategory,
      tenureType: 'MAILO', // default, can be extended later
      priceUgx: payload.priceUgx,
      listingAgentId: localStorage.getItem('ownit-agent-id') || 'agent-guest',
      tenantId: 'tenant-001',
      currency: payload.currency || 'UGX',
      status: 'UNDER_VERIFICATION',
      verification: documentKeys.length > 0 ? 'PENDING_REVIEW' : 'PENDING_DOCUMENTS',
      // Spatial data
      title: payload.title,
      listingIntent: payload.transactionType,
      district: payload.district,
      town: payload.subCounty,
      zone: payload.zone,
      parish: payload.parish,
      landmark: payload.landmark,
      latitude: payload.latitude ? Number(payload.latitude) : undefined,
      longitude: payload.longitude ? Number(payload.longitude) : undefined,
      description: payload.description,
      agentName: payload.agentName,
      agentPhone: payload.agentPhone,
      images: imageKeys,
      videoUrls: videoKeys.length > 0 ? videoKeys : undefined,
      documents: documentKeys.length > 0 ? documentKeys : undefined,
      // Parcels - required by property-core
      parcels: payload.latitude && payload.longitude ? [{
        district: payload.district,
        geometry: [{ lat: Number(payload.latitude), lng: Number(payload.longitude) }]
      }] : [{
        district: payload.district,
        geometry: [{ lat: 0.3476, lng: 32.5825 }]
      }],
      // Booking deposit
      bookingDeposit: payload.bookingDepositEnabled ? {
        amount: payload.bookingDepositAmount,
        holdDays: payload.bookingDepositDays,
      } : undefined,
      // Instalments
      installments: payload.instalmentEnabled ? {
        downPaymentPercent: payload.instalmentPercent || 50,
        periodMonths: payload.instalmentMonths || 6,
      } : undefined,
      deviceContext: { wifiAvailable: payload.wifiAvailable },
      ...payload.extra,
    };

    if (USE_REAL) {
      const res = await fetch(`${API}/properties`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jsonPayload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create listing');
      return data;
    } else {
      const listings = JSON.parse(localStorage.getItem('ownit-mock-listings') || '[]');
      const newListing = { id: `mock-${Date.now()}`, ...jsonPayload, createdAt: new Date().toISOString() };
      listings.push(newListing);
      localStorage.setItem('ownit-mock-listings', JSON.stringify(listings));
      return newListing;
    }
  }
};
