import { latLngToCell } from 'h3-js';
import { S2 } from 's2-geometry';
import utm from 'utm';
import { lonLatToCell, bigIntToHex } from 'a5-js';

export class SpatialEngine {
  computeCells(lat: number, lng: number) {
    const h3 = latLngToCell(lat, lng, 12);
    const s2 = S2.latLngToKey(lat, lng, 16);
    const { easting, northing, zoneNum, zoneLetter } = utm.fromLatLon(lat, lng);
    const a5CellId = lonLatToCell([lng as any, lat as any], 30);
    const a5Hex = bigIntToHex(a5CellId);

    return {
      h3,
      s2,
      utm: { x: easting, y: northing, zone: `${zoneNum}${zoneLetter}` },
      a5: { cellId: a5CellId, hex: a5Hex },
    };
  }
}