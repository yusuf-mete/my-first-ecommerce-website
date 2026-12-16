export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#252B42',
        muted: '#737373',
        primary: '#23A6F0',
        success: '#2DC071',
        secondary: '#23856D',
        surface: '#FAFAFA',
        faint: '#BDBDBD',
        danger: '#E74040',
        border: '#E6E6E6',
        hero: '#00B4D4',
        accent: '#8EC2F2',
      },
      fontFamily: { sans: ['Montserrat', 'sans-serif'] },
      maxWidth: { content: '66rem', card: '22rem', page: '90rem' },
      minHeight: { hero: '45rem' },
      height: {
        editor: '31rem',
        product: '27rem',
        post: '19rem',
        campaign: '42rem',
        gallery: '28rem',
      },
      flex: { 2: '2 1 0%' },
      boxShadow: { card: '0 2px 4px #0000001a' },
    },
  },
  plugins: [],
};
