
import { createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: {
      fontFamily: '"Lora", serif',
      fontWeight: 600,
    },
    h2: {
      fontFamily: '"Lora", serif',
      fontWeight: 600,
    },
    h3: {
      fontFamily: '"Lora", serif',
      fontWeight: 600,
    },
  },
  palette: {
    mode: 'dark',

    primary: {
      main: '#B34D42',
      light: '#CF7568',
      dark: '#8F3B33',
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: '#C09A83',
      light: '#D6B7A2',
      dark: '#8F5F52',
      contrastText: '#241D18',
    },

    background: {
      default: '#211E19',
      paper: '#302A23',
    },

    text: {
      primary: '#EFE0CA',
      secondary: '#B9A995',
    },

    divider: '#494036',

    error: {
      main: '#E57373',
    },

    success: {
      main: '#8FAF8B',
    },

    warning: {
      main: '#D6A65C',
    },

    info: {
      main: '#91AFC1',
    },
  },
});

export default darkTheme;
