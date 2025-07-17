import replace from '@rollup/plugin-replace';

export default {
  input: 'src/main.js',
  output: {
    file: `bundle.rollup.${process.env.NODE_ENV}.js`,
    format: 'es'
  },
  plugins: [
    replace({
      __DEV__: process.env.NODE_ENV !== 'production' ? 'true' : 'false',
      preventAssignment: true
    })
  ]
};
