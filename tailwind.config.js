/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      keyframes: {
        rollDown: {
          '0%': { height: '0', opacity: 0 },
          '100%': { height: '7rem', opacity: 1 }, // Adjust height as necessary
        },
        rollUp: {
          '0%': { height: '7rem', opacity: 1 }, // Match the height used in rollDown
          '100%': { height: '0', opacity: 0 },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
      },
      animation: {
        rollDown: 'rollDown 0.3s ease-out forwards',
        rollUp: 'rollUp 0.3s ease-out forwards',
        bounce: 'bounce 1.5s infinite',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        gradientBlue: '#180f4e',
        gradientBlue0: '#3220E5',
        gradientBlue13: '#573EEC',
        gradientBlue25: '#7859F2',
        gradientBlueeb: '#694ceb',
        gradientBlue6c: '#31216c',
        gradientBlue89: '#3b2589',
        gradientBlue4e: '#19124e',
        gradientBlue70: '#241970',
        gradientBlue49: '#1b1349',
        gradientBluee3: '#746ae3',
        gradientBlue9e: '#50309e',
        gradientBluee7: '#4531e7',
        gradientIndigo36: '#9A75F8',
        gradientIndigo50: '#C194FF',
        gradientIndigo62: '#B172E8',
        gradientIndigocf: '#7532cf',
        gradientIndigoe2: '#9e72e2',
        gradientIndigo50: '#2b2850',
        gradientIndigo950: '#362950',
        gradientIndigoe7: '#a269e7',
        gradientPurple74: '#A24DCF',
        gradientPurple86: '#922AB8',
        gradientPurple100: '#80009C',
        gradientPurple: '#430e5e',
        gradientPurplebc: '#8e3fbc',
        gradientPurple65: '#3c1f65',
        gradientPurple7b: '#4b1a7b',
        gradientPurple3b: '#300e3b',
        gradientPurple98: '#853198',
        gradientPurple8f: '#66228f',
        gradientPurplea6: '#880ea6',
        appGreyC9: '#C9C9C9',
        appGreyD8: '#D8D8D8',
        appGreyD3: '#D3D3D3',
        appGreyED: '#EDEDED',
        appGray77: '#777777',
        appGray4E: '#4E4E4E',
        appGrayE3: '#E3E3E3',
        appGrayC2: '#C2C2C2',
        appBlueFF: '#0075FF',
        appRed00: '#FF0000',
        appTextPurple: '#9540C8',
        appAdminPanelGreen:'#34E955',
        appAdminPanelYellow:'#F8E237',
        appAdminPanelOrange:'#FF702D',
        appAdminPanelRed:'#F94F4F',
      }
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide')
  ],
};
