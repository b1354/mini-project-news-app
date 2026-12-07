
import { createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FFFFFF',
      contrastText: '#171717',
    },
    secondary: {
      main: '#A3A3A3',
      contrastText: '#171717',
    },
    background: {
      default: '#111111',
      paper: '#1C1C1C',
    },
    text: {
      primary: '#F5F5F5',
      secondary: '#A3A3A3',
    },
    divider: '#383838',
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
    },
    h2: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
    },
    h3: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
    },
  },
});

export default darkTheme;
