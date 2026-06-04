import { FeedbackWidget } from '../../../components/property-detail/FeedbackWidget';
import { LocalOpinions } from '../../../components/property-detail/LocalOpinions';

export const PropertyFeedback = ({ propertyId, lat, lng, area }: any) => (
  <>
    {lat && lng && <FeedbackWidget propertyId={propertyId} lat={lat} lng={lng} />}
    <LocalOpinions area={area} />
  </>
);
