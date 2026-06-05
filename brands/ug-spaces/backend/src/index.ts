import express from 'express';
import { PlacesAPI } from '@creftys/places-api';

const app = express();
const port = 4001;

app.get('/api/places/nearby', async (req, res) => {
  const lat = parseFloat(req.query.lat as string);
  const lng = parseFloat(req.query.lng as string);
  const radius = parseInt(req.query.radius as string) || 1000;
  const placesAPI = new PlacesAPI();
  const places = await placesAPI.getNearbyPlaces(lat, lng, radius);
  res.json(places);
});

app.listen(port, () => {
  console.log(`UG SpaceS backend listening on port ${port}`);
});
