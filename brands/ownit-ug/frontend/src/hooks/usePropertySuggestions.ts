import { useMemo } from 'react';
const NEIGHBOURHOODS = ['Kololo','Naguru','Ntinda','Mutundwe','Kitende','Munyonyo','Mbarara','Gulu','Entebbe','Jinja','Muyenga','Bukoto','Luzira','Kisaasi','Makindye','Kabalagala','Kyambogo','Bunga','Kiwatule','Kyanja','Kireka','Bweyogerere','Wakiso','Nsambya','Old Kampala'];
const PROPERTY_TYPES = ['Apartment','Self contained','Bungalow','Condo','Villa','Single room','Double room','Mansion','Townhouse','Penthouse','Studio','Land','Farmland','Warehouse','Shop'];
const QUALIFIERS = ['1bdrm','2bdrm','3bdrm','4bdrm','5bdrm','single','double','triple','luxury','modern','spacious'];
function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }
export function usePropertySuggestions(query: string) {
  return useMemo(() => {
    if (!query || query.trim().length < 2) return [];
    const q = query.toLowerCase().trim();
    const results = new Set<string>();
    for (const hood of shuffle(NEIGHBOURHOODS).slice(0,6)) {
      for (const type of shuffle(PROPERTY_TYPES).slice(0,3)) {
        const phrase = `${type} in ${hood}`;
        if (phrase.toLowerCase().includes(q)) results.add(phrase);
      }
    }
    for (const qual of shuffle(QUALIFIERS).slice(0,4)) {
      for (const type of shuffle(PROPERTY_TYPES).slice(0,2)) {
        for (const hood of shuffle(NEIGHBOURHOODS).slice(0,3)) {
          const phrase = `${qual} ${type} in ${hood}`;
          if (phrase.toLowerCase().includes(q)) results.add(phrase);
        }
      }
    }
    for (const hood of NEIGHBOURHOODS) { if (hood.toLowerCase().includes(q)) results.add(hood); }
    for (const type of PROPERTY_TYPES) { if (type.toLowerCase().includes(q)) results.add(type); }
    return Array.from(results).slice(0,8);
  }, [query]);
}
