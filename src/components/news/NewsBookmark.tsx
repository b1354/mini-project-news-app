
import { Box, Typography } from '@mui/material';

import NewsCard from './NewsCard';
import type { Article } from '@/types/article';

import {
    removeBookmark,
    setActiveArticels,
} from '@/store/article-slice';

import {
    useAppDispatch,
    useAppSelector,
} from '@/store/redux-hook';

import { openSidebar } from '@/store/sidebar-slice';

const NewsBookmark = () => {
    const dispatch = useAppDispatch();

    const bookmarks = useAppSelector(
        (state) => state.article.bookmarks
    );

    const handleCardClick = (article: Article) => {
        dispatch(setActiveArticels(article));
        dispatch(openSidebar());
    };

    const handleBookmarkClick = (article: Article) => {
        dispatch(removeBookmark(article.url));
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
                Bookmark List
            </Typography>

            <Typography variant="body2" color="text.secondary">
                {bookmarks.length} articles saved
            </Typography>

            {bookmarks.length === 0 && (
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        py: 8,
                        gap: 1,
                        border: 1,
                        borderColor: 'divider',
                        borderRadius: 2,
                    }}
                >
                    <Typography variant="h6">
                        No bookmarks yet
                    </Typography>

                    <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          textAlign: "center"
                        }}
                    >
                        Save interesting articles from News Feed
                        to read them later.
                    </Typography>
                </Box>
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
                {bookmarks.map((article, index) => (
                    <NewsCard
                        key={`${article.url}-${String(index)}`}
                        article={article}
                        onClick={handleCardClick}
                        isBookmarked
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

export default NewsBookmark;
