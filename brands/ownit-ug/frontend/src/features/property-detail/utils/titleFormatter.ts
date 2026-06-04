export const formatPropertyTitle = (property: any): string => {
  if (property.title) return property.title;
  const parts: string[] = [];
  if (property.type) parts.push(property.type);
  if (property.district) parts.push(`in ${property.district}`);
  if (parts.length === 0) return "Property";
  return parts.join(' ');
};
export const formatLocationDisplay = (property: any): string => {
  const parts: string[] = [];
  if (property.town) parts.push(property.town);
  if (property.zone) parts.push(property.zone);
  if (property.district) parts.push(property.district);
  if (parts.length === 0) return "Location not specified";
  return parts.join(', ');
};
