import type { PointOfInterest } from "../types"

function haversineDistance(lat1:number,lng1:number,lat2:number,lng2:number):number{
  const R=6371000
  const dLat=(lat2-lat1)*Math.PI/180
  const dLng=(lng2-lng1)*Math.PI/180
  const a=Math.sin(dLat/2)**2+Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2
  return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))
}

export function findNearest(
  pois:PointOfInterest[],
  target:{lat:number;lng:number},
  maxResults=5
):{poi:PointOfInterest;distanceMetres:number}[]{
  return pois
    .map(poi=>({poi,distanceMetres:haversineDistance(target.lat,target.lng,poi.coordinate.lat,poi.coordinate.lng)}))
    .sort((a,b)=>a.distanceMetres-b.distanceMetres)
    .slice(0,maxResults)
}
