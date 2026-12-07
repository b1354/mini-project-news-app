
import { createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
  typography: {
    fontFamily: '"Plus Jakarta Sans", sans-serif',

    h1: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    h2: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 600,
    },
    h4: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
    body1: {
      lineHeight: 1.7,
    },
  },

  palette: {
    mode: 'dark',

    primary: {
      main: '#C3A568',
      light: '#DFC58D',
      dark: '#947744',
      contrastText: '#18251D',
    },
    secondary: {
      main: '#8FAE98',
      light: '#B6CCBB',
      dark: '#5F8169',
      contrastText: '#152219',
    },

    success: {
      main: '#8FB69A',
      light: '#B7D1BE',
      dark: '#60856A',
      contrastText: '#152219',
    },
    error: {
      main: '#D58A82',
      light: '#E6B2AC',
      dark: '#A75D55',
      contrastText: '#281615',
    },
    warning: {
      main: '#D4B16D',
      light: '#E7CA91',
      dark: '#A58243',
      contrastText: '#2A2112',
    },
    info: {
      main: '#91B6C2',
      light: '#B9D2D9',
      dark: '#618895',
      contrastText: '#152126',
    },

    background: {
      default: '#101713',
      paper: '#19231D',
    },

    text: {
      primary: '#F0EBDD',
      secondary: '#A6B0A5',
      disabled: '#69746B',
    },

    divider: '#303D33',
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#101713',
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #303D33',
          borderRadius: 16,
          backgroundImage: 'none',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.16)',
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '9px 18px',
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
  },
});

export default darkTheme;
