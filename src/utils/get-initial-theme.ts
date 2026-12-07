import type { ITheme, ThemeName, ThemeMode } from "@/themes";

export const getInitialTheme = (): ITheme => {
    const savedTheme = localStorage.getItem('theme');
    const savedMode = localStorage.getItem('mode');

    let theme: ThemeName;

    switch (savedTheme) {
        case 'classic':
            theme = 'classic';
            break;
        case 'newspaper':
            theme = 'newspaper';
            break;
        case 'noir':
            theme = 'noir';
            break;
        case 'cyber':
            theme = 'cyber';
            break;
        default:
            theme = 'newspaper';
            break;
    }

    const mode: ThemeMode =
        savedMode === 'light' || savedMode === 'dark'
            ? savedMode
            : window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light';

    return { theme, mode };
};

export default getInitialTheme