import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Article } from '@/types/article';

interface ArticleState {
    bookmarks: Article[];
    articles: Article[];
    activeArticles?: Article | null;
}

const initialState: ArticleState = {
    bookmarks: [],
    articles: [],
    activeArticles: null
};

const articleSlice = createSlice({
    name: 'article',
    initialState,
    reducers: {
        setArticles: (state, action: PayloadAction<Article[]>) => {
            state.articles = action.payload;
        },

        setActiveArticels: (state, action: PayloadAction<Article | null>) => {
            state.activeArticles = action.payload
        },

        addBookmark: (state, action: PayloadAction<Article>) => {
            const exists = state.bookmarks.some(
                (article) => article.url === action.payload.url
            );

            if (!exists) {
                state.bookmarks.push(action.payload);
            }
        },

        removeBookmark: (state, action: PayloadAction<string>) => {
            state.bookmarks = state.bookmarks.filter(
                (article) => article.url !== action.payload
            );
        },
    },
});

export const {
    setArticles,
    setActiveArticels,
    addBookmark,
    removeBookmark,
} = articleSlice.actions;

export { articleSlice }