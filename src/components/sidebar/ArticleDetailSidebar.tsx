import {
    Box,
    Typography,
    Divider,
    Chip,
    IconButton,
    Tooltip,
} from '@mui/material';

import {
    BookmarkBorder,
    Bookmark,
    Share,
} from '@mui/icons-material';

import type { Article } from '@/types/article';
import CImage from '@/components/UI/CImage';

interface ArticleDetailSidebarProps {
    article: Article | null;
    onClose: () => void;
    onBookmark?: (article: Article) => void;
    isBookmarked?: boolean;
    onShare?: (article: Article) => void;
}

const formatDate = (dateString: string): string => {
    const date = new Date(dateString);

    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

export const ArticleDetailSidebar = ({
    article,
    onBookmark,
    isBookmarked = false,
    onShare,
}: ArticleDetailSidebarProps) => {
    if (!article) return null;

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                minHeight: 0,
                overflowY: 'auto',
                overflowX: 'hidden',
                gap: 2,
                p: 2.5,

                '&::-webkit-scrollbar': {
                    width: 6,
                },

                '&::-webkit-scrollbar-thumb': {
                    bgcolor: 'action.disabled',
                    borderRadius: 3,
                },
            }}
        >
            {/* Article Image */}
            {article.urlToImage && (
                <Box
                    sx={{
                        width: '100%',
                        height: 'auto',
                        flexShrink: 0,
                        overflow: 'hidden',
                        borderRadius: 2,
                        bgcolor: 'action.hover',
                    }}
                >
                    <CImage
                        src={article.urlToImage}
                        alt={article.title}
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                        }}
                    />
                </Box>
            )}

            {/* Article Title */}
            <Typography
                variant="h5"
                sx={{
                    fontWeight: 700,
                    lineHeight: 1.35,
                    letterSpacing: '-0.02em',
                    color: 'text.primary',
                    overflowWrap: 'anywhere',
                }}
            >
                {article.title}
            </Typography>

            {/* Metadata */}
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 1,
                }}
            >
                {article.source?.name && (
                    <Chip
                        label={article.source.name}
                        size="small"
                        variant="outlined"
                        color="primary"
                        sx={{
                            maxWidth: '100%',
                            height: 28,
                            borderRadius: 1.5,
                            fontWeight: 600,
                            fontSize: '0.75rem',

                            '& .MuiChip-label': {
                                px: 1.25,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            },
                        }}
                    />
                )}

                {article.author && (
                    <Chip
                        label={`By ${article.author}`}
                        size="small"
                        variant="outlined"
                        sx={{
                            maxWidth: '100%',
                            height: 28,
                            borderRadius: 1.5,
                            color: 'text.secondary',
                            borderColor: 'divider',
                            fontSize: '0.75rem',

                            '& .MuiChip-label': {
                                px: 1.25,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            },
                        }}
                    />
                )}

                <Chip
                    label={formatDate(article.publishedAt)}
                    size="small"
                    variant="outlined"
                    sx={{
                        height: 28,
                        borderRadius: 1.5,
                        color: 'text.secondary',
                        borderColor: 'divider',
                        fontSize: '0.75rem',

                        '& .MuiChip-label': {
                            px: 1.25,
                        },
                    }}
                />
            </Box>

            <Divider sx={{ borderColor: 'divider' }} />

            {/* Article Description */}
            {article.description && (
                <Typography
                    variant="body1"
                    sx={{
                        color: 'text.secondary',
                        lineHeight: 1.8,
                        fontSize: '0.95rem',
                        overflowWrap: 'anywhere',
                    }}
                >
                    {article.description}
                </Typography>
            )}

            {/* Source Link */}
            {article.url && (
                <Box
                    sx={{
                        pt: 2,
                        mt: 1,
                        borderTop: 1,
                        borderColor: 'divider',
                    }}
                >
                    <Typography
                        variant="overline"
                        sx={{
                            display: 'block',
                            color: 'text.secondary',
                            fontWeight: 700,
                            letterSpacing: '0.08em',
                            lineHeight: 1.5,
                            mb: 1,
                        }}
                    >
                        Original Source
                    </Typography>

                    <Box
                        component="a"
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                            display: 'block',
                            color: 'primary.main',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            lineHeight: 1.6,
                            textDecoration: 'none',
                            overflowWrap: 'anywhere',
                            transition: 'color 0.2s ease',

                            '&:hover': {
                                color: 'primary.dark',
                                textDecoration: 'underline',
                            },
                        }}
                    >
                        {article.url}
                    </Box>
                </Box>
            )}

            {/* Actions */}
            {(onBookmark || onShare) && (
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        pt: 1,
                        borderTop: 1,
                        borderColor: 'divider',
                    }}
                >
                    {onBookmark && (
                        <Tooltip
                            title={
                                isBookmarked
                                    ? 'Remove bookmark'
                                    : 'Bookmark article'
                            }
                        >
                            <IconButton
                                onClick={() => onBookmark(article)}
                                color={isBookmarked ? 'primary' : 'default'}
                                aria-label={
                                    isBookmarked
                                        ? 'Remove bookmark'
                                        : 'Bookmark article'
                                }
                                sx={{
                                    borderRadius: 2,
                                    border: 1,
                                    borderColor: isBookmarked
                                        ? 'primary.main'
                                        : 'divider',
                                    bgcolor: isBookmarked
                                        ? 'action.selected'
                                        : 'transparent',
                                }}
                            >
                                {isBookmarked ? (
                                    <Bookmark />
                                ) : (
                                    <BookmarkBorder />
                                )}
                            </IconButton>
                        </Tooltip>
                    )}

                    {onShare && (
                        <Tooltip title="Share article">
                            <IconButton
                                onClick={() => onShare(article)}
                                aria-label="Share article"
                                sx={{
                                    borderRadius: 2,
                                    border: 1,
                                    borderColor: 'divider',
                                }}
                            >
                                <Share />
                            </IconButton>
                        </Tooltip>
                    )}
                </Box>
            )}
        </Box>
    );
};

export default ArticleDetailSidebar;