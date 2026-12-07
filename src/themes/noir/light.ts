
import { createTheme } from '@mui/material/styles';

const lightTheme = createTheme({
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
    mode: 'light',

    primary: {
      main: '#174D3B',
      light: '#477963',
      dark: '#0E3327',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#B18A45',
      light: '#D2B477',
      dark: '#80612E',
      contrastText: '#FFFFFF',
    },

    success: {
      main: '#48765C',
      light: '#8DAF97',
      dark: '#2D513D',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#A64D48',
      light: '#D28B84',
      dark: '#77332F',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#B18438',
      light: '#D5B36F',
      dark: '#805E27',
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#587D8A',
      light: '#96B6C0',
      dark: '#365864',
      contrastText: '#FFFFFF',
    },

    background: {
      default: '#F3EFE5',
      paper: '#FFFCF5',
    },

    text: {
      primary: '#192720',
      secondary: '#6F756B',
      disabled: '#AAA99F',
    },

    divider: '#DDD6C5',
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#F3EFE5',
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #E4DDCE',
          borderRadius: 16,
          boxShadow: '0 8px 30px rgba(23, 45, 33, 0.045)',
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

export default lightTheme;
