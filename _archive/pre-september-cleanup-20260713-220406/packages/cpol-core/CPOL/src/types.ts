export interface ProofOfLocation {
  id: string
  brokerId: string
  propertyId: string
  gps: { lat: number; lng: number }
  capturedAt: Date
  photoHash: string
  isValid: boolean
}
