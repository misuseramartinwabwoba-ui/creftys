module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/tests"],
  testMatch: ["**/*.test.ts"],
  verbose: true,
  moduleNameMapper: {
    "^@creftys/spatial-core$": "<rootDir>/../spatial-core/src/index.ts",
    "^@creftys/shared-types$": "<rootDir>/../shared-types/src/index.ts"
  }
};
