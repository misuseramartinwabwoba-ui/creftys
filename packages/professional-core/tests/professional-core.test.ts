import { findProfessionalsByCategory, rankByRating, getTopProfessionals } from "../src/services/professional-core.service";
import type { Professional } from "../src/entities/professional-core.entity";
describe("professional-core", () => {
  const professionals: Professional[] = [
    { id:"p1", fullName:"Mugisha Builders", phone:"256700000001", category:"CONTRACTOR", capabilities:{ category:"CONTRACTOR", specialisations:["residential"], yearsOfExperience:10, licenses:[], insuranceProvided:true }, verificationLevel:"VERIFIED", serviceRegions:[{ districts:["Wakiso","Kampala"] }], reviews:[{ rating:5, reviewerId:"a1", createdAt: new Date() }], averageRating:5.0, completedJobs:20, activeStatus:"AVAILABLE", joinedAt: new Date(), updatedAt: new Date() },
  ];
  it("finds by category and district", () => {
    const result = findProfessionalsByCategory(professionals, "CONTRACTOR", "Wakiso");
    expect(result).toHaveLength(1);
  });
  it("ranks by rating", () => {
    const ranked = rankByRating(professionals);
    expect(ranked[0].averageRating).toBe(5.0);
  });
});