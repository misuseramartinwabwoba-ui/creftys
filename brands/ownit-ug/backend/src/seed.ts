export const seedProperties = [
  {
    id: "prop_001",
    title: "Modern Villa in Kololo",
    priceUgx: 850000000,
    district: "Kampala",
    town: "Kololo",
    zone: "Upper Kololo",
    type: "HOUSE",
    listingIntent: "FOR_SALE",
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
    tenureType: "MAILO",  // <-- ADDED at property level
    latitude: 0.3312,
    longitude: 32.5945,
    parcels: [
      {
        parcelNumber: "KLA-001-2024",
        area: 350,
        tenureType: "MAILO",
        titleStatus: "CLEAN",
        ownerName: "John Mukasa",
        registrationDate: new Date("2020-01-15").toISOString()
      }
    ],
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
    listingIntent: "FOR_SALE",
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
    tenureType: "LEASEHOLD",
    latitude: 0.3372,
    longitude: 32.5988,
    parcels: [
      {
        parcelNumber: "KLA-002-2024",
        area: 180,
        tenureType: "LEASEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Grace Nambooze",
        registrationDate: new Date("2019-08-22").toISOString()
      }
    ],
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
    listingIntent: "FOR_SALE",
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
    tenureType: "FREEHOLD",
    latitude: 0.0512,
    longitude: 32.4647,
    parcels: [
      {
        parcelNumber: "WAK-003-2024",
        area: 500,
        tenureType: "FREEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Rebecca Kirabo",
        registrationDate: new Date("2021-03-10").toISOString()
      }
    ],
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
    listingIntent: "LEASE",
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
    tenureType: "LEASEHOLD",
    latitude: 0.3212,
    longitude: 32.6182,
    parcels: [
      {
        parcelNumber: "KLA-004-2024",
        area: 1000,
        tenureType: "LEASEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Nakawa Business Park Ltd",
        registrationDate: new Date("2018-11-05").toISOString()
      }
    ],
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
    listingIntent: "FOR_SALE",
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
    tenureType: "MAILO",
    latitude: 0.3042,
    longitude: 32.6021,
    parcels: [
      {
        parcelNumber: "KLA-005-2024",
        area: 400,
        tenureType: "MAILO",
        titleStatus: "CLEAN",
        ownerName: "Robert Ssebunya",
        registrationDate: new Date("2019-12-20").toISOString()
      }
    ],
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
    listingIntent: "FOR_RENT",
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
    tenureType: "LEASEHOLD",
    latitude: 0.3579,
    longitude: 32.6226,
    parcels: [
      {
        parcelNumber: "KLA-006-2024",
        area: 120,
        tenureType: "LEASEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Ntinda Heights Ltd",
        registrationDate: new Date("2020-07-14").toISOString()
      }
    ],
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
    listingIntent: "FOR_SALE",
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
    tenureType: "FREEHOLD",
    latitude: 0.3152,
    longitude: 32.5815,
    parcels: [
      {
        parcelNumber: "KLA-007-2024",
        area: 250,
        tenureType: "FREEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Nakasero Developers",
        registrationDate: new Date("2021-09-01").toISOString()
      }
    ],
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
    listingIntent: "FOR_SALE",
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
    tenureType: "MAILO",
    latitude: 0.2502,
    longitude: 32.6662,
    parcels: [
      {
        parcelNumber: "MUK-008-2024",
        area: 2000,
        tenureType: "MAILO",
        titleStatus: "CLEAN",
        ownerName: "Mukono Agro Farms",
        registrationDate: new Date("2017-05-18").toISOString()
      }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_009",
    title: "Cozy Home in Najjera",
    priceUgx: 380000000,
    district: "Wakiso",
    town: "Najjera",
    zone: "Najjera Central",
    type: "HOUSE",
    listingIntent: "FOR_SALE",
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
    tenureType: "LEASEHOLD",
    latitude: 0.3685,
    longitude: 32.6284,
    parcels: [
      {
        parcelNumber: "WAK-009-2024",
        area: 250,
        tenureType: "LEASEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Najjera Homes Ltd",
        registrationDate: new Date("2020-02-28").toISOString()
      }
    ],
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
    listingIntent: "FOR_SALE",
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
    tenureType: "FREEHOLD",
    latitude: 0.4419,
    longitude: 33.2008,
    parcels: [
      {
        parcelNumber: "JIN-010-2024",
        area: 450,
        tenureType: "FREEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Jinja Riverside Estate",
        registrationDate: new Date("2019-09-12").toISOString()
      }
    ],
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
    listingIntent: "LEASE",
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
    tenureType: "LEASEHOLD",
    latitude: -0.6031,
    longitude: 30.6636,
    parcels: [
      {
        parcelNumber: "MBA-011-2024",
        area: 200,
        tenureType: "LEASEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Mbarara Business Hub",
        registrationDate: new Date("2021-01-07").toISOString()
      }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: "prop_012",
    title: "Beachfront Villa in Gulu",
    priceUgx: 950000000,
    district: "Gulu",
    town: "Gulu City",
    zone: "Pece",
    type: "HOUSE",
    listingIntent: "FOR_SALE",
    bedrooms: 4,
    bathrooms: 3,
    landArea: 600,
    builtUpArea: 450,
    images: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800",
      "https://images.unsplash.com/photo-1582268611691-6f7b6b3e9c4d?w=800",
      "https://images.unsplash.com/photo-1582268612239-2a1c8e9e7f1d?w=800",
      "https://images.unsplash.com/photo-1582268612239-4e1f5e1c2a3d?w=800",
      "https://images.unsplash.com/photo-1582268612239-6b1e2f7e8a0d?w=800",
      "https://images.unsplash.com/photo-1582268612239-7e1c1d9a5f2b?w=800"
    ],
    isVerified: true,
    trustScore: 94,
    tenureType: "FREEHOLD",
    latitude: 2.7718,
    longitude: 32.3036,
    parcels: [
      {
        parcelNumber: "GUL-012-2024",
        area: 600,
        tenureType: "FREEHOLD",
        titleStatus: "CLEAN",
        ownerName: "Gulu Lakeview Properties",
        registrationDate: new Date("2018-06-25").toISOString()
      }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];