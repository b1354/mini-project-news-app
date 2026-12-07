
import { createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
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
    mode: 'dark',

    primary: {
      main: '#00FF9C',
      light: '#66FFC2',
      dark: '#00B36D',
      contrastText: '#04130D',
    },

    secondary: {
      main: '#00D9FF',
      light: '#73EFFF',
      dark: '#009CB8',
      contrastText: '#001316',
    },

    success: {
      main: '#00FF9C',
      light: '#66FFC2',
      dark: '#00B36D',
      contrastText: '#04130D',
    },

    error: {
      main: '#FF4267',
      light: '#FF8097',
      dark: '#C91F45',
      contrastText: '#FFFFFF',
    },

    warning: {
      main: '#FFD166',
      light: '#FFE29B',
      dark: '#C99A35',
      contrastText: '#191204',
    },

    info: {
      main: '#00D9FF',
      light: '#73EFFF',
      dark: '#009CB8',
      contrastText: '#001316',
    },

    background: {
      default: '#080C0B',
      paper: '#101715',
    },

    text: {
      primary: '#D7E5DE',
      secondary: '#82968C',
      disabled: '#46574F',
    },

    divider: '#24332C',
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#080C0B',
          scrollbarColor: '#24332C #080C0B',
        },
        '::selection': {
          backgroundColor: '#00FF9C',
          color: '#04130D',
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #24332C',
          borderRadius: 8,
          backgroundImage: 'none',
          boxShadow: '0 0 20px rgba(0, 255, 156, 0.025)',
        },
      },
    },

   MuiButton: {
  styleOverrides: {
    root: {
      borderRadius: 6,
      padding: '9px 18px',
      transition: 'all 180ms ease',

      '&.MuiButton-containedPrimary': {
        boxShadow: '0 0 12px rgba(0, 255, 156, 0.12)',

        '&:hover': {
          boxShadow: '0 0 18px rgba(0, 255, 156, 0.28)',
        },
      },
    },
  },
},

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#00FF9C',
            boxShadow: '0 0 8px rgba(0, 255, 156, 0.12)',
          },
        },
      },
    },
  },
});

export default darkTheme;
