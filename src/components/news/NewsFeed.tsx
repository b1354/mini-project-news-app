
import { useState } from 'react';
import { Box, Typography } from '@mui/material';

import NewsCard from './NewsCard';
import SearchBar from '../UI/CSearchbar';
import { useArticles } from '@/services/articles/articles.queries';

import type { Article, GetArticlesParams } from '@/types/article';

import {
    setActiveArticels,
    addBookmark,
    removeBookmark,
} from '@/store/article-slice';

import {
    useAppDispatch,
    useAppSelector,
} from '@/store/redux-hook';

import { openSidebar } from '@/store/sidebar-slice';

const MAX_ARTICLES = 5;

const NewsFeed = () => {
    const dispatch = useAppDispatch();

    const bookmarks = useAppSelector(
        (state) => state.article.bookmarks
    );

    const [searchParams, setSearchParams] =
        useState<GetArticlesParams>({
            country: 'us',
        });

    const { data, isLoading, error } = useArticles(searchParams);

    const articles = (data?.articles ?? []).slice(0, MAX_ARTICLES);

    const handleSearch = (query: string, category: string) => {
        if (!query.trim() && category === 'all') {
            setSearchParams({ country: 'us' });
            return;
        }

        setSearchParams({
            country: 'us',
            q: query.trim() || undefined,
            ...(category !== 'all' && { category }),
        });
    };

    const handleCardClick = (article: Article) => {
        dispatch(setActiveArticels(article));
        dispatch(openSidebar());
    };

    const handleBookmarkClick = (article: Article) => {
        const exists = bookmarks.some(
            (item) => item.url === article.url
        );

        dispatch(
            exists
                ? removeBookmark(article.url)
                : addBookmark(article)
        );
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                width: '100%',
            }}
        >
            <Typography variant="h5" component="h2">
                News Search
            </Typography>

            <SearchBar onSearch={handleSearch} />

            {isLoading && (
                <Typography>Loading articles...</Typography>
            )}

            {error && (
                <Typography color="error">
                    Failed to load articles.
                </Typography>
            )}

            {!isLoading && !error && articles.length === 0 && (
                <Typography color="text.secondary">
                    No articles found.
                </Typography>
            )}

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns:
                        'repeat(auto-fill, minmax(min(260px, 100%), 1fr))',
                    gap: 2,
                    width: '100%',
                }}
            >
                {articles.map((article) => (
                    <NewsCard
                        key={article.url}
                        article={article}
                        onClick={handleCardClick}
                        isBookmarked={bookmarks.some(
                            (item) => item.url === article.url
                        )}
                        onBookmarkClick={handleBookmarkClick}
                        sx={{
                            width: '100%',
                            maxWidth: '100%',
                        }}
                    />
                ))}
            </Box>
        </Box>
    );
};

export default NewsFeed;
