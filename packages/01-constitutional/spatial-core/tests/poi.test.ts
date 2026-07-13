import { findNearest, PointOfInterest } from "../src/poi/proximity";

describe("POI proximity", () => {
  const pois: PointOfInterest[] = [
    { id: "h1", name: "Mulago", category: "hospital", coordinate: { lat: 0.338, lng: 32.576 } },
    { id: "h2", name: "Nsambya", category: "hospital", coordinate: { lat: 0.305, lng: 32.588 } },
  ];

  it("finds the nearest hospital (Nsambya is closer to the target)", () => {
    const result = findNearest(pois, { lat: 0.320, lng: 32.580 }, 1);
    expect(result).toHaveLength(1);
    // Nsambya is ~1891 m away; Mulago is ~2047 m
    expect(result[0].poi.id).toBe("h2");
  });
});
