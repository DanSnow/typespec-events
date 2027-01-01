import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['./src/index.ts', './src/decorators.ts', './src/testing/index.ts'],
  dts: true,
  // Keep one file per module, so dist has the layout the TypeSpec compiler and its test host load
  unbundle: true,
  fixedExtension: false,
});
