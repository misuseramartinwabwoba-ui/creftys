import { findWorkersByCategory } from "../src/services/assurica-placements-core.service";
describe("assurica-placements-core", () => {
  it("finds available workers in district", () => {
    const workers = [{ id:"w1", fullName:"John", phone:"256700000001", category:"CONSTRUCTION_LABOURER", skills:["bricklaying"], experienceYears:3, district:"Wakiso", availability:"AVAILABLE", joinedAt: new Date() }];
    const result = findWorkersByCategory(workers, "CONSTRUCTION_LABOURER", "Wakiso");
    expect(result).toHaveLength(1);
  });
});