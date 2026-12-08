
import type { Article } from '@/types/article';

const CACHE_KEY = 'articles_cache';
const CACHE_DURATION = 30 * 60 * 1000;

interface ArticleCache {
    articles: Article[];
    timestamp: number;
}

// Validasi struktur dasar cache
const isArticleCache = (value: unknown): value is ArticleCache => {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    if (!('articles' in value) || !('timestamp' in value)) {
        return false;
    }

    return (
        Array.isArray(value.articles) &&
        typeof value.timestamp === 'number' &&
        Number.isFinite(value.timestamp)
    );
};

export const articleCache = {
    save(articles: Article[]): void {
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

            const parsed: unknown = JSON.parse(raw);

            if (!isArticleCache(parsed)) {
                this.clear();
                return null;
            }

            const isExpired =
                Date.now() - parsed.timestamp >= CACHE_DURATION;

            if (isExpired) {
                this.clear();
                return null;
            }

            return parsed.articles;
        } catch {
            try {
                localStorage.removeItem(CACHE_KEY);
            } catch {
                // localStorage mungkin tidak tersedia
            }

            return null;
        }
    },

    clear(): void {
        try {
            localStorage.removeItem(CACHE_KEY);
        } catch (error) {
            console.error('Failed to clear article cache:', error);
        }
    },
};
