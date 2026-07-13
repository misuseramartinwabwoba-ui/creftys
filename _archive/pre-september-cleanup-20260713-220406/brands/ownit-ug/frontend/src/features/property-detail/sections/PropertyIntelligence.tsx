import { SoilTruthSnapshot } from '../../../components/property-detail/SoilTruthSnapshot';
import { ParcelIntelligence } from '../../../components/property-detail/ParcelIntelligence';
import { OwnershipTimeline } from '../../../components/property-detail/OwnershipTimeline';
import { PriceBenchmark } from '../../../components/property-detail/PriceBenchmark';
import { LandTenureInfo } from '../../../components/property-detail/LandTenureInfo';

export const PropertyIntelligence = ({ property, lat, lng, district, parcels, price }: any) => (
  <>
    {lat && lng && <SoilTruthSnapshot lat={lat} lng={lng} district={district} />}
    <LandTenureInfo data={property} />
    <ParcelIntelligence parcels={parcels} />
    <OwnershipTimeline parcels={parcels} />
    <PriceBenchmark price={price} district={district} propertyId={property.id} />
  </>
);
