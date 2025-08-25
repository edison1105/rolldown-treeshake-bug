import { defineConfig } from 'rolldown';

export default defineConfig({
  input: 'src/main.js',
  output: {
    file: `bundle.rolldown.${process.env.NODE_ENV}.js`,
    minify: 'dce-only',
  },
  define:{
    __DEV__: process.env.NODE_ENV !== 'production' ? 'true' : 'false',
  }
});