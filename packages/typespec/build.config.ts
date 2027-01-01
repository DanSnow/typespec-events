import { defineBuildConfig } from 'unbuild';

export default defineBuildConfig({
  entries: [
    {
      builder: 'mkdist',
      input: './src',
      outDir: './dist',
      ext: 'js',
      pattern: ['**', '!**/__tests__/**'],
    },
  ],
  clean: true,
  declaration: 'node16',
});
