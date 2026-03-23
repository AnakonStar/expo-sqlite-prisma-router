import colorsDefault from "tailwindcss/colors";

const customColors = {
    brand: {
        100: '#F0F9FF',
        200: '#D3EEFF',
        300: '#B6E3FF',
        400: '#92D5FF',
        500: '#6EC7FF',
        600: '#63B3E6',
        700: '#5395BF',
        800: '#427799',
        900: '#315972',

    }
}

export const colors = {
    ...colorsDefault,
    ...customColors,
};
