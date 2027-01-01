import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        paper: '#F4F1E9',
        slate: {
          50: '#F5F3EC',
          100: '#EAE6DA',
          200: '#D8D2C2',
          300: '#B9B19C',
          400: '#928A75',
          500: '#716A58',
          600: '#565043',
          700: '#403B31',
          800: '#292620',
          900: '#1B1915',
          950: '#11100D'
        },
        amber: {
          50: '#FFF4EE',
          100: '#FFE4D5',
          200: '#FFC5A8',
          300: '#FF9D70',
          400: '#FF7A45',
          500: '#FF5A1F',
          600: '#E8430F',
          700: '#BF330C',
          800: '#982B0E',
          900: '#7A250E'
        }
      },
      opacity: {
        15: '0.15',
        35: '0.35',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        85: '0.85'
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Archivo', '"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        num: ['Oswald', '"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  }
} satisfies Config
