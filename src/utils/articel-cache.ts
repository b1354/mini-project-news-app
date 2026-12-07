import type { Article } from '@/types/article';

const CACHE_KEY = 'articles_cache';
const CACHE_DURATION = 30 * 60 * 1000;

interface ArticleCache {
    articles: Article[];
    timestamp: number;
}

export const articleCache = {
    save(articles: Article[]) {
        try {
            const cache: ArticleCache = {
                articles,
                timestamp: Date.now(),
            };

            localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
        } catch (error) {
            console.error('Failed to save article cache:', error);
        }
    },

    get(): Article[] | null {
        try {
            const raw = localStorage.getItem(CACHE_KEY);

            if (!raw) return null;

            const cache: ArticleCache = JSON.parse(raw);

            const isExpired =
                Date.now() - cache.timestamp >= CACHE_DURATION;

            if (isExpired) {
                localStorage.removeItem(CACHE_KEY);
                return null;
            }

            return cache.articles;
        } catch {
            localStorage.removeItem(CACHE_KEY);
            return null;
        }
    },

    clear() {
        localStorage.removeItem(CACHE_KEY);
    },
};