import Unimport from 'unimport/unplugin'

export default {
  build: {
    minify: false,
  },
  plugins: [
    Unimport.vite({ dirs: ['./utils'] }),
  ]
};
