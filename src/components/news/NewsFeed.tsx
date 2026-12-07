
import { useState } from 'react';
import { Box, Typography } from '@mui/material';

import NewsCard from './NewsCard';
import SearchBar from '../UI/CSearchbar';
import { useArticles } from '@/services/articles/articles.queries';
import type { Article, GetArticlesParams } from '@/types/article';
import { setActiveArticels } from '@/store/article-slice';
import { useAppDispatch } from '@/store/redux-hook';
import { openSidebar } from '@/store/sidebar-slice';

// import { DUMMY_ARTICLES } from '@/config/constant';

const MAX_ARTICLES = 5;

const NewsFeed = () => {
    const dispatch = useAppDispatch();
    
    const [searchParams, setSearchParams] = useState<GetArticlesParams>({
        country: 'us',
    });

    const { data, isLoading, isFetching, error } = useArticles(searchParams);
    const articles = (data?.articles ?? []).slice(0, MAX_ARTICLES);

    // const articles = DUMMY_ARTICLES

    const handleSearch = (query: string, category: string) => {
        if (!query.trim() && category === 'all') {
            setSearchParams({ country: 'us' });
            return;
        }

        setSearchParams({
            q: query.trim() || undefined,
            category: category === 'all' ? undefined : category,
            country: undefined,
        });
    };

    const handleCardClick = (article: Article) => {
        dispatch(setActiveArticels(article))
        dispatch(openSidebar())
    }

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

            {isLoading && <Typography>Loading articles...</Typography>}

            {error && (
                <Typography color="error">
                    Failed to load articles.
                </Typography>
            )}

            {isFetching && !isLoading && (
                <Typography variant="caption" color="text.secondary">
                    Updating articles...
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
                    gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))',
                    gap: 2,
                    width: '100%',
                }}
            >
                {articles.map((article, index) => (
                    <NewsCard
                        key={`${article.url}-${index}`}
                        article={article}
                        onClick={(article) =>
                            handleCardClick(article)
                        }
                        isBookmarked={false}
                        sx={{ width: '100%', maxWidth: '100%' }}
                    />
                ))}
            </Box>
        </Box>
    );
};

export default NewsFeed;
