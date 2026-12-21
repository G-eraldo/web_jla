export default {
  content: ['./app/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: { serif: ['Playfair Display', 'serif'], sans: ['DM Sans', 'sans-serif'] },
      // Palette « Champagne & rose sablé » : les photos produits gardent leur fond d'origine.
      colors: {
        brun: '#3b2b28',
        'brun-2': '#67564f',
        sourdine: '#77665f',
        champagne: '#d5b388',
        'champagne-ink': '#8f6b40',
        halo: '#fbf0ed',
        soie: '#f7efe6',
        ligne: '#ece4e0'
      },
      transitionTimingFunction: { douce: 'cubic-bezier(.22,1,.36,1)' }
    }
  }
}
