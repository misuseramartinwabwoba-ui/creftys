import { findProductsByCategory } from "../src/services/layicify-core.service";
describe("layicify-core", () => {
  it("finds products in district", () => {
    const products = [{ id:"pr1", name:"Cement 50kg", category:"CONSTRUCTION_MATERIALS", priceUGX:35000, description:"Portland cement", images:[], sellerPhone:"256700000001", district:"Wakiso", inStock:true, createdAt: new Date() }];
    const result = findProductsByCategory(products, "CONSTRUCTION_MATERIALS", "Wakiso");
    expect(result).toHaveLength(1);
  });
});