
import { createTheme } from '@mui/material/styles';

const lightTheme = createTheme({
  typography: {
    fontFamily: '"JetBrains Mono", monospace',

    h1: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.04em',
    },
    h2: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 600,
    },
    h4: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    body1: {
      lineHeight: 1.7,
    },
    body2: {
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'uppercase',
      fontWeight: 600,
      letterSpacing: '0.04em',
    },
  },

  palette: {
    mode: 'light',

    primary: {
      main: '#087F5B',
      light: '#37A884',
      dark: '#045A40',
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: '#087E9B',
      light: '#36A7C3',
      dark: '#04576D',
      contrastText: '#FFFFFF',
    },

    success: {
      main: '#087F5B',
      light: '#37A884',
      dark: '#045A40',
      contrastText: '#FFFFFF',
    },

    error: {
      main: '#D93652',
      light: '#EF7184',
      dark: '#A92139',
      contrastText: '#FFFFFF',
    },

    warning: {
      main: '#B7791F',
      light: '#D6A34D',
      dark: '#805010',
      contrastText: '#FFFFFF',
    },

    info: {
      main: '#087E9B',
      light: '#36A7C3',
      dark: '#04576D',
      contrastText: '#FFFFFF',
    },

    background: {
      default: '#F2F5F3',
      paper: '#FFFFFF',
    },

    text: {
      primary: '#14231C',
      secondary: '#5F7167',
      disabled: '#A0ADA5',
    },

    divider: '#DCE5DF',
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#F2F5F3',
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #DCE5DF',
          borderRadius: 8,
          boxShadow: '0 4px 18px rgba(8, 50, 32, 0.035)',
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: '9px 18px',
          transition: 'all 180ms ease',
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 6,
        },
      },
    },
  },
});

export default lightTheme;
