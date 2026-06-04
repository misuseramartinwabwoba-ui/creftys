const fs = require('fs');
const path = require('path');

// Mock data for Ugandan properties
const properties = [
  {
    id: "prop_001",
    title: "Modern Villa in Kololo",
    priceUgx: 850000000,
    district: "Kampala",
    town: "Kololo",
    zone: "Upper Kololo",
    type: "HOUSE",
    intent: "FOR_SALE",
    bedrooms: 4,
    bathrooms: 3,
    landArea: 350,
    builtUpArea: 280,
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800"
    ],
    isVerified: true,
    trustScore: 95,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_002",
    title: "Executive Apartment in Naguru",
    priceUgx: 450000000,
    district: "Kampala",
    town: "Naguru",
    zone: "Naguru Hill",
    type: "APARTMENT",
    intent: "FOR_SALE",
    bedrooms: 3,
    bathrooms: 2,
    landArea: 180,
    builtUpArea: 150,
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=800",
      "https://images.unsplash.com/photo-1560185009-5aed0b5d1e1a?w=800",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
      "https://images.unsplash.com/photo-1560185127-9e1f4f6d7a1a?w=800",
      "https://images.unsplash.com/photo-1560185127-4e1f3c8b2d7a?w=800"
    ],
    isVerified: true,
    trustScore: 92,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_003",
    title: "Lakefront Property in Entebbe",
    priceUgx: 1200000000,
    district: "Wakiso",
    town: "Entebbe",
    zone: "Kitoro",
    type: "HOUSE",
    intent: "FOR_SALE",
    bedrooms: 5,
    bathrooms: 4,
    landArea: 500,
    builtUpArea: 400,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800",
      "https://images.unsplash.com/photo-1582268611691-6f7b6b3e9c4d?w=800",
      "https://images.unsplash.com/photo-1582268612239-2a1c8e9e7f1d?w=800",
      "https://images.unsplash.com/photo-1582268612239-4e1f5e1c2a3d?w=800",
      "https://images.unsplash.com/photo-1582268612239-6b1e2f7e8a0d?w=800"
    ],
    isVerified: true,
    trustScore: 98,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_004",
    title: "Commercial Building in Nakawa",
    priceUgx: 2500000000,
    district: "Kampala",
    town: "Nakawa",
    zone: "Industrial Area",
    type: "COMMERCIAL",
    intent: "LEASE",
    bedrooms: 0,
    bathrooms: 6,
    landArea: 1000,
    builtUpArea: 800,
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      "https://images.unsplash.com/photo-1497366811353-8b8d0c6c9f1d?w=800",
      "https://images.unsplash.com/photo-1497366811353-8b8d0c6c9f1e?w=800",
      "https://images.unsplash.com/photo-1497366811353-8b8d0c6c9f1f?w=800",
      "https://images.unsplash.com/photo-1497366811353-8b8d0c6c9f10?w=800"
    ],
    isVerified: true,
    trustScore: 88,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_005",
    title: "Family Home in Muyenga",
    priceUgx: 650000000,
    district: "Kampala",
    town: "Muyenga",
    zone: "Muyenga Hill",
    type: "HOUSE",
    intent: "FOR_SALE",
    bedrooms: 4,
    bathrooms: 3,
    landArea: 400,
    builtUpArea: 320,
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118d?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118e?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118f?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c251180?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c251181?w=800"
    ],
    isVerified: true,
    trustScore: 91,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_006",
    title: "Modern Apartment for Rent in Ntinda",
    priceUgx: 3500000,
    district: "Kampala",
    town: "Ntinda",
    zone: "Ntinda Shopping Centre",
    type: "APARTMENT",
    intent: "FOR_RENT",
    bedrooms: 2,
    bathrooms: 2,
    landArea: 120,
    builtUpArea: 100,
    images: [
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=800",
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647b?w=800",
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647c?w=800",
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647d?w=800",
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647e?w=800",
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647f?w=800"
    ],
    isVerified: true,
    trustScore: 87,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_007",
    title: "Luxury Penthouse in Kampala Central",
    priceUgx: 1500000000,
    district: "Kampala",
    town: "Central",
    zone: "Nakasero",
    type: "APARTMENT",
    intent: "FOR_SALE",
    bedrooms: 3,
    bathrooms: 3,
    landArea: 250,
    builtUpArea: 220,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539aa?w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539ab?w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539ac?w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539ad?w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539ae?w=800"
    ],
    isVerified: true,
    trustScore: 96,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_008",
    title: "Farm Land in Mukono",
    priceUgx: 180000000,
    district: "Mukono",
    town: "Mukono Town",
    zone: "Seeta",
    type: "LAND",
    intent: "FOR_SALE",
    bedrooms: 0,
    bathrooms: 0,
    landArea: 2000,
    builtUpArea: 0,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747eg?w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747eh?w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ei?w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ej?w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ek?w=800"
    ],
    isVerified: true,
    trustScore: 85,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  // Add more properties with Najjera, Jinja, Mbarara etc.
  {
    id: "prop_009",
    title: "Cozy Home in Najjera",
    priceUgx: 380000000,
    district: "Wakiso",
    town: "Najjera",
    zone: "Najjera Central",
    type: "HOUSE",
    intent: "FOR_SALE",
    bedrooms: 3,
    bathrooms: 2,
    landArea: 250,
    builtUpArea: 180,
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b915?w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b916?w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b917?w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b918?w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b919?w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b920?w=800"
    ],
    isVerified: true,
    trustScore: 89,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_010",
    title: "Riverside Bungalow in Jinja",
    priceUgx: 520000000,
    district: "Jinja",
    town: "Jinja City",
    zone: "Nalufenya",
    type: "HOUSE",
    intent: "FOR_SALE",
    bedrooms: 4,
    bathrooms: 3,
    landArea: 450,
    builtUpArea: 300,
    images: [
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=800",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f4?w=800",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f5?w=800",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f6?w=800",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f7?w=800",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f8?w=800"
    ],
    isVerified: true,
    trustScore: 93,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_011",
    title: "Modern Office Space in Mbarara",
    priceUgx: 290000000,
    district: "Mbarara",
    town: "Mbarara City",
    zone: "Kamukuzi",
    type: "COMMERCIAL",
    intent: "LEASE",
    bedrooms: 0,
    bathrooms: 2,
    landArea: 200,
    builtUpArea: 150,
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297d?w=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297e?w=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297f?w=800",
      "https://images.unsplash.com/photo-1497366216548-375260702980?w=800",
      "https://images.unsplash.com/photo-1497366216548-375260702981?w=800"
    ],
    isVerified: true,
    trustScore: 86,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Save to a file that the backend can read
const dataPath = path.join(__dirname, 'seed-data.json');
fs.writeFileSync(dataPath, JSON.stringify(properties, null, 2));
console.log(`✅ Seeded ${properties.length} properties to ${dataPath}`);

// Also export to be used in backend if needed
module.exports = properties;
