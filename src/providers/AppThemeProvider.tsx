import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import themes from '@/themes';
import { useAppSelector } from '@/store/redux-hook';

export default function AppThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, mode } = useAppSelector(
    (state) => state.theme
  );

  const selectedTheme = themes[theme][mode];

  return (
    <ThemeProvider theme={selectedTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}