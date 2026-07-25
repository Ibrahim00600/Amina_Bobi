module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0B6EF6',
        success: '#12B76A',
        brandGray: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E6EEF8',
          500: '#475569'
        }
      }
    }
  },
  plugins: []
}
