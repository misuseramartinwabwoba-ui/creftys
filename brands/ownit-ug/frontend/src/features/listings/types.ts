export interface ListingState {
  listingIntent?: string;
  type?: string;
  instalments?: boolean;
  downPayment?: number;
  instalmentPeriod?: number;
  town?: string;
  district?: string;
  latitude?: number;
  longitude?: number;
}
