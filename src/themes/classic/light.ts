import { createTheme } from '@mui/material/styles';

const lightTheme = createTheme({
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
    primary: {
      main: '#8B735B',
      light: '#B09A81',
      dark: '#6B5743',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#A58B72',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#71866A',
      light: '#A0B398',
      dark: '#52664C',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#B56F68',
      light: '#D49B94',
      dark: '#8D514B',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#B18A50',
      light: '#D1B17D',
      dark: '#896834',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#EFE0CA',
      paper: '#F8F1E7',
    },
    text: {
      primary: '#595145',
      secondary: '#8F7B65',
    },
    divider: '#D8C6AD',
  },
});

export default lightTheme;