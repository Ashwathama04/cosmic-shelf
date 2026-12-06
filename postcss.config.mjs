import postcss from 'postcss'

export default {
  plugins: {
    tailwindcss: true,
    autoprefixer: {
      flexbox: 'no-2008',
    },
  },
}