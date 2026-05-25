import type { Config } from '@jest/types';
const config: Config.InitialOptions = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  moduleNameMapper: {
    '^@creftys/(.*)$': '<rootDir>/../$1/src'
  }
};
export default config;
