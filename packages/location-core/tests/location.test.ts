import { createLocation, validateLocation } from "../src/index";

describe("location-core", () => {
  it("creates a valid Uganda location", () => {
    const loc = createLocation({
      country: "UG",
      district: "Wakiso",
      county: "Busiro",
      subCounty: "Ndejje",
      parish: "Kibutika",
    });
    expect(loc.id).toBeTruthy();
    expect(loc.fullPath).toContain("Wakiso");
    expect(validateLocation(loc).valid).toBe(true);
  });
});
