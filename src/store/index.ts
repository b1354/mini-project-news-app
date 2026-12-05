import { configureStore } from "@reduxjs/toolkit";
import { themeSlice } from "./theme-slice";

export const store = configureStore({
    reducer: {
        theme: themeSlice.reducer
    }
})

let previousTheme = store.getState().theme.mode;

store.subscribe(() => {
  const currentTheme = store.getState().theme.mode;

  if (currentTheme !== previousTheme) {
    previousTheme = currentTheme;
    localStorage.setItem('theme', currentTheme);
  }
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store