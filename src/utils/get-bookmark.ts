import type { Article } from '@/types/article';

const BOOKMARK_KEY = 'bookmarks';

export const getBookmarks = (): Article[] => {
    try {
        const data = localStorage.getItem(BOOKMARK_KEY);

        if (!data) return [];

        return JSON.parse(data) as Article[];
    } catch {
        return [];
    }
};

export const saveBookmarks = (bookmarks: Article[]) => {
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks));
};