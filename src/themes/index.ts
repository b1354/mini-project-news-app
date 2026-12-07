import classicDark from "./classic/dark";
import classicLight from "./classic/light";

import newspaperDark from "./newspaper/dark";
import newspaperLight from "./newspaper/light";

import noirDark from "./noir/dark";
import noirLight from "./noir/light";

import cyberDark from "./cyber/dark";
import cyberLight from "./cyber/light";

const themes = {
    classic: {
        dark: classicDark,
        light: classicLight,
    },
    newspaper: {
        dark: newspaperDark,
        light: newspaperLight,
    },
    noir: {
        dark: noirDark,
        light: noirLight,
    },
    cyber: {
        dark: cyberDark,
        light: cyberLight,
    }
}

export type ThemeName = keyof typeof themes;
export type ThemeMode = 'light' | 'dark';

export interface ITheme {
    theme: ThemeName;
    mode: ThemeMode;
}

export default themes;