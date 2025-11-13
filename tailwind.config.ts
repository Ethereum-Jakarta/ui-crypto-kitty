import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Official CryptoKitties color palette
        kitty: {
          coral: {
            DEFAULT: '#45f0f4',
            light: '#c5eefa',
          },
          babyblue: {
            DEFAULT: '#4eb4f9',
            light: '#dcebfc',
          },
          topaz: {
            DEFAULT: '#0ba09c',
            light: '#d1eeeb',
          },
          mintgreen: {
            DEFAULT: '#43edac',
            light: '#cdf5d4',
          },
          limegreen: {
            DEFAULT: '#aef72f',
            light: '#d9f5cb',
          },
          babypuke: {
            DEFAULT: '#bcba5e',
            light: '#eff1e0',
          },
          chestnut: {
            DEFAULT: '#a56429',
            light: '#efe1da',
          },
          strawberry: {
            DEFAULT: '#ef4b62',
            light: '#fcdede',
          },
          pumpkin: {
            DEFAULT: '#ffa039',
            light: '#fae1ca',
          },
          gold: {
            DEFAULT: '#fcdf35',
            light: '#faf4cf',
          },
          sizzurp: {
            DEFAULT: '#7c40ff',
            light: '#dfdffa',
          },
          bubblegum: {
            DEFAULT: '#ef52d1',
            light: '#fadff4',
          },
          violet: {
            DEFAULT: '#ba8aff',
            light: '#ede2f5',
          },
          thundergrey: {
            DEFAULT: '#828282',
            light: '#eee9e8',
          },
        },
        // Primary colors for the app
        primary: {
          50: '#dcebfc',
          100: '#c5eefa',
          200: '#dcebfc',
          300: '#4eb4f9',
          400: '#45f0f4',
          500: '#0ba09c',
          600: '#0ba09c',
          700: '#0ba09c',
          800: '#0ba09c',
          900: '#0ba09c',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-cosmic': 'linear-gradient(135deg, #45f0f4 0%, #4eb4f9 50%, #ba8aff 100%)',
        'gradient-kitty': 'linear-gradient(135deg, #ef52d1 0%, #ef4b62 100%)',
        'gradient-warm': 'linear-gradient(135deg, #ffa039 0%, #fcdf35 100%)',
        'gradient-cool': 'linear-gradient(135deg, #43edac 0%, #45f0f4 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      }
    },
  },
  plugins: [],
};
export default config;
