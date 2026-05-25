import { validateProperty, canTransition, VALID_TENURE_TYPES } from "../src/index";

describe("property-core invariants", () => {
  it("rejects a property with no parcels", () => {
    const result = validateProperty({ parcels: [] } as any);
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.startsWith("I1"))).toBe(true);
  });

  it("passes a minimal valid property", () => {
    const result = validateProperty({
      parcels: [{ geometry: [1,2,3], areaSqm: 100, locationId: "loc-1", district: "Wakiso", tenureType: "mailo", cellCode: "UG-36N-001-01-001" }],
      tenureType: "mailo",
      titles: [],
      status: "DRAFT",
      verification: "UNVERIFIED",
      priceUgx: 10000000,
      type: "LAND",
      currency: "UGX",
      countryCode: "UG",
      listingAgentId: "agent-1",
      diasporaEligible: false,
      fractionalAvailable: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any);
    expect(result.valid).toBe(true);
  });

  it("rejects kibanja with titles", () => {
    const result = validateProperty({
      parcels: [{ geometry: [1,2,3], areaSqm: 100, locationId: "loc-1", district: "Wakiso", tenureType: "kibanja", cellCode: "UG-36N-001-01-001" }],
      tenureType: "kibanja",
      titles: [{ id: "t1", type: "MAILO", parcelId: "p1", owner: "X", encumbrances: [] }],
      status: "DRAFT",
      verification: "UNVERIFIED",
      priceUgx: 10000000,
      type: "LAND",
      currency: "UGX",
      countryCode: "UG",
      listingAgentId: "agent-1",
      diasporaEligible: false,
      fractionalAvailable: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any);
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes("I7"))).toBe(true);
  });

  it("blocks ACTIVE without VERIFIED", () => {
    const result = validateProperty({
      parcels: [{ geometry: [1,2,3], areaSqm: 100, locationId: "loc-1", district: "Wakiso", tenureType: "mailo", cellCode: "UG-36N-001-01-001" }],
      tenureType: "mailo",
      titles: [],
      status: "ACTIVE",
      verification: "UNVERIFIED",
      priceUgx: 10000000,
      type: "LAND",
      currency: "UGX",
      countryCode: "UG",
      listingAgentId: "agent-1",
      diasporaEligible: false,
      fractionalAvailable: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any);
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes("I26"))).toBe(true);
  });
});

describe("property-core lifecycle", () => {
  it("allows DRAFT → SUBMITTED", () => {
    expect(canTransition("DRAFT", "SUBMITTED")).toBe(true);
  });
  it("rejects DRAFT → ACTIVE", () => {
    expect(canTransition("DRAFT", "ACTIVE")).toBe(false);
  });
});
