/** Design tokens read from ecommerce-desktop-1 and ecommerce-mobile-1. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#252B42', muted: '#737373', primary: '#23A6F0',
        success: '#2DC071', secondary: '#23856D', surface: '#FAFAFA',
        faint: '#BDBDBD', danger: '#E74040', border: '#E6E6E6',
      },
      fontFamily: { sans: ['Montserrat', 'sans-serif'] },
      maxWidth: { content: '1050px' },
      boxShadow: { card: '0 2px 4px #0000001a' },
    },
  },
  plugins: [],
};
