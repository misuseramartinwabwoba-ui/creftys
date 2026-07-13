import { useState, useEffect } from 'react';
import { listingService } from '../services/listing.service';

export interface ListingState {
  transactionType: string;
  propertyCategory: string;
  title: string;
  district: string;
  subCounty: string;
  parish: string;
  zone: string;
  landmark: string;
  latitude: string;
  longitude: string;
  priceUgx: string;
  currency: string;
  description: string;
  bookingDepositEnabled: boolean;
  bookingDepositAmount: string;
  bookingDepositDays: string;
  instalmentEnabled: boolean;
  instalmentPercent: string;
  instalmentMonths: string;
  agentName: string;
  agentPhone: string;
  extra: Record<string, any>;
  images: File[];
  imagePreviewUrls: string[];
  videos: File[];
  videoPreviewUrls: string[];
  documents: File[];
  docLabels: string[];
}

const initialState: ListingState = {
  transactionType: 'FOR_SALE',
  propertyCategory: 'HOUSE',
  title: '',
  district: '',
  subCounty: '',
  parish: '',
  zone: '',
  landmark: '',
  latitude: '',
  longitude: '',
  priceUgx: '',
  currency: 'UGX',
  description: '',
  bookingDepositEnabled: false,
  bookingDepositAmount: '',
  bookingDepositDays: '7',
  instalmentEnabled: false,
  instalmentPercent: '50',
  instalmentMonths: '',
  agentName: localStorage.getItem('ownit-agent-name') || '',
  agentPhone: localStorage.getItem('ownit-agent-phone') || '256700000000',
  extra: {},
  images: [],
  imagePreviewUrls: [],
  videos: [],
  videoPreviewUrls: [],
  documents: [],
  docLabels: [],
};

export function useCreateListing() {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<ListingState>(initialState);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [gpsLoading, setGpsLoading] = useState(false);
  const [wifiAvailable, setWifiAvailable] = useState<boolean | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    const conn = (navigator as any).connection;
    if (!conn) return;
    const update = () => setWifiAvailable(conn.type === 'wifi');
    update();
    conn.addEventListener('change', update);
    return () => conn.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('ownit-draft');
    if (saved) {
      try {
        const draft = JSON.parse(saved);
        setState(prev => ({
          ...prev,
          ...draft,
          images: [],
          videos: [],
          imagePreviewUrls: [],
          videoPreviewUrls: [],
        }));
      } catch {}
    }
  }, []);

  const updateField = (field: string, value: any) => setState(prev => ({ ...prev, [field]: value }));

  const next = () => setStep(s => Math.min(s + 1, 6));
  const prev = () => setStep(s => Math.max(s - 1, 0));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!state.title.trim()) e.title = 'Title required';
    if (!state.district) e.district = 'District required';
    if (!state.priceUgx || Number(state.priceUgx) < 10000) e.priceUgx = 'Price at least UGX 10,000';
    if (isNaN(Number(state.priceUgx))) e.priceUgx = 'Numbers only';
    // Ghost listing prevention: require at least 3 photos
    if (state.images.length < 3) e.images = 'At least 3 photos required (ghost listing prevention)';
    // Ghost listing prevention: require GPS coordinates
    if (!state.latitude || !state.longitude) e.location = 'GPS coordinates required (proof of location)';
    if (!state.agentPhone) e.agentPhone = 'Phone required';
    else if (!/^256\d{9}$/.test(state.agentPhone)) e.agentPhone = 'Use format 256700000000';
    if (state.bookingDepositEnabled && (!state.bookingDepositAmount || Number(state.bookingDepositAmount) <= 0))
      e.bookingDepositAmount = 'Amount required';
    if (state.instalmentEnabled) {
      if (!state.instalmentPercent || Number(state.instalmentPercent) <= 0 || Number(state.instalmentPercent) > 100)
        e.instalmentPercent = 'Must be 1-100';
      if (!state.instalmentMonths || Number(state.instalmentMonths) <= 0)
        e.instalmentMonths = 'Months required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return null;
    setLoading(true);
    setServerError(null);
    try {
      const result = await listingService.create({
        ...state,
        priceUgx: Number(state.priceUgx),
        bookingDepositAmount: state.bookingDepositEnabled ? Number(state.bookingDepositAmount) : undefined,
        bookingDepositDays: state.bookingDepositEnabled ? Number(state.bookingDepositDays) : undefined,
        instalmentPercent: state.instalmentEnabled ? Number(state.instalmentPercent) : undefined,
        instalmentMonths: state.instalmentEnabled ? Number(state.instalmentMonths) : undefined,
        wifiAvailable,
      } as any);
      localStorage.removeItem('ownit-draft');
      return result;
    } catch (error: any) {
      setServerError(error.message || 'Submission failed');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const captureGPS = () => {
    if (!navigator.geolocation) return;
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        updateField('latitude', pos.coords.latitude.toFixed(6));
        updateField('longitude', pos.coords.longitude.toFixed(6));
        setGpsLoading(false);
      },
      () => setGpsLoading(false),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const saveDraft = () => {
    const { images, videos, documents, imagePreviewUrls, videoPreviewUrls, docLabels, ...rest } = state;
    localStorage.setItem('ownit-draft', JSON.stringify(rest));
  };

  return {
    step, next, prev, state, setState, updateField,
    submit, loading, errors, serverError,
    gpsLoading, captureGPS, wifiAvailable, saveDraft,
  };
}
