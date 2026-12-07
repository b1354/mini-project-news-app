
import type { ITheme, ThemeMode, ThemeName } from '@/themes';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const getInitialTheme = (): ITheme => {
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

const initialState: ITheme = getInitialTheme();

export const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light';
            localStorage.setItem('mode', state.mode);
        },

        setMode: (state, action: PayloadAction<ThemeMode>) => {
            state.mode = action.payload;
            localStorage.setItem('mode', action.payload);
        },

        setTheme: (state, action: PayloadAction<ThemeName>) => {
            state.theme = action.payload;
            localStorage.setItem('theme', action.payload);
        },
    },
});

export const { toggleTheme, setMode, setTheme } = themeSlice.actions;

export default themeSlice.reducer;
