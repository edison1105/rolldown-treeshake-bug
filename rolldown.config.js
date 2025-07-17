import { defineConfig } from 'rolldown';

export default defineConfig({
  input: 'src/main.js',
  output: {
    file: `bundle.rolldown.${process.env.NODE_ENV}.js`,
  },
  define:{
    __DEV__: process.env.NODE_ENV !== 'production' ? 'true' : 'false',
  }
});