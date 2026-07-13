import type { Professional } from "../entities/professional-core.entity";
export function findProfessionalsByCategory(professionals: Professional[], category: string, district: string): Professional[] {
  return professionals.filter(p => p.category === category && p.serviceRegions.some(r => r.districts.includes(district)) && p.activeStatus === "AVAILABLE");
}
export function rankByRating(professionals: Professional[]): Professional[] {
  return [...professionals].sort((a, b) => b.averageRating - a.averageRating);
}
export function getTopProfessionals(professionals: Professional[], category: string, district: string, limit: number = 3): Professional[] {
  const matched = findProfessionalsByCategory(professionals, category, district);
  return rankByRating(matched).slice(0, limit);
}