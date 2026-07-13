import { PropertyGallery } from '../../../components/property-detail/PropertyGallery';
import { PropertyStatusBadge } from './PropertyStatusBadge';
import { formatUGX } from '../utils/formatters';
import { formatPropertyTitle } from '../utils/titleFormatter';

export const PropertyHero = ({ property, images, lat, lng, onSave, isSaved, onHide }: any) => {
  const price = property.priceUgx ?? property.price ?? 0;
  const priceFormatted = formatUGX(price);
  const title = formatPropertyTitle(property);
  return (
    <>
      <div className="relative">
        <PropertyGallery images={images} propertyName={title} lat={lat} lng={lng} onSave={onSave} isSaved={isSaved} onHide={onHide} />
        <div className="absolute top-4 left-4 z-10"><PropertyStatusBadge status={property.status || 'FOR SALE'} /></div>
      </div>
      <div className="mt-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900">{title}</h1>
        <p className="text-2xl font-bold text-primary-700 mt-1">{priceFormatted}</p>
      </div>
    </>
  );
};
