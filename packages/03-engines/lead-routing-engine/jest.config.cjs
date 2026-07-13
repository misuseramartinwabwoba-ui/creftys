module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/tests"],
  testMatch: ["**/*.test.ts"],
  verbose: true,
  moduleNameMapper: {
    "^@creftys/agent-core$": "<rootDir>/../agent-core/src/index.ts",
    "^@creftys/cpol-core$": "<rootDir>/../CPOL/src/index.ts",
    "^@creftys/property-core$": "<rootDir>/../property-core/src/index.ts",
    "^@creftys/spatial-core$": "<rootDir>/../spatial-core/src/index.ts",
    "^@creftys/shared-types$": "<rootDir>/../shared-types/src/index.ts"
  }
};
