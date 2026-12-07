import { configureStore } from "@reduxjs/toolkit";
import { themeSlice } from "./theme-slice";
import { articleSlice } from "./article-slice";
import { sidebarSlice } from "./sidebar-slice";

export const store = configureStore({
    reducer: {
        theme: themeSlice.reducer,
        article: articleSlice.reducer,
        sidebar: sidebarSlice.reducer,
    }
})

let previousTheme = store.getState().theme;

store.subscribe(() => {
  const currentTheme = store.getState().theme;
  if (
    currentTheme.theme !== previousTheme.theme ||
    currentTheme.mode !== previousTheme.mode
  ) {
    previousTheme = currentTheme;

    localStorage.setItem('theme', currentTheme.theme);
    localStorage.setItem('mode', currentTheme.mode);
  }
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store