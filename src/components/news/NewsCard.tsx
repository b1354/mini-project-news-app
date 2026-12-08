import type { SystemStyleObject } from '@mui/system';

import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    Typography,
    IconButton,
    Tooltip,
    Divider,
    type Theme,
} from '@mui/material';

import BookmarkRoundedIcon from '@mui/icons-material/BookmarkRounded';
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded';

import CImage from '@/components/UI/CImage';
import CImagePlaceholder from '../UI/CImagePlaceholder';
import type { Article } from '@/types/article';

interface NewsCardProps {
    article: Article;
    onClick?: (article: Article) => void;
    isBookmarked?: boolean;
    onBookmarkClick?: (article: Article) => void;
    sx: SystemStyleObject<Theme>
}

const NewsCard = ({
    article,
    onClick,
    sx,
    isBookmarked = false,
    onBookmarkClick,
}: NewsCardProps) => {
    return (
        <Card
            elevation={0}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                border: 1,
                borderColor: 'divider',
                borderRadius: 2,
                overflow: 'hidden',
                transition: 'all 0.2s ease',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 3,
                },
                ...sx,
            }}
        >
            <CardActionArea
                onClick={() => onClick?.(article)}
                sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                }}
            >
                {/* Image */}
                <Box sx={{ width: '100%', height: 180, position: 'relative' }}>
                    {article.urlToImage ? (
                        <CImage
                            src={article.urlToImage}
                            alt={article.title}
                            width="100%"
                            height="100%"
                            objectFit="cover"
                        />
                    ) : (
                        <CImagePlaceholder />
                    )}

                    {/* Bookmark Button */}
                    <Tooltip title={isBookmarked ? 'Remove bookmark' : 'Save article'}>
                        <IconButton
                            onClick={(event) => {
                                event.stopPropagation();
                                onBookmarkClick?.(article);
                            }}
                            sx={{
                                position: 'absolute',
                                top: 8,
                                right: 8,
                                bgcolor: 'background.paper',
                                color: isBookmarked ? 'primary.main' : 'text.primary',
                                boxShadow: 1,
                                '&:hover': {
                                    bgcolor: 'background.paper',
                                    color: 'primary.main',
                                },
                            }}
                        >
                            {isBookmarked ? (
                                <BookmarkRoundedIcon />
                            ) : (
                                <BookmarkBorderRoundedIcon />
                            )}
                        </IconButton>
                    </Tooltip>
                </Box>

                {/* Content */}
                <CardContent
                    sx={{
                        flex: 1,
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1,
                    }}
                >
                    {/* Title */}
                    <Typography
                        variant="subtitle1"
                        sx={{
                            fontWeight: 600,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            'webkit-box-orient': 'vertical',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            minHeight: '3em',
                            lineHeight: 1.5,
                        }}
                    >
                        {article.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            'webkit-box-orient': 'vertical',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            lineHeight: 1.5,
                            minHeight: '4.5em',
                        }}
                    >
                        {article.description ?? 'No description available.'}
                    </Typography>

                    <Box sx={{ flexGrow: 1 }} />

                    <Divider />

                    {/* Source & Published At */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 1,
                        }}
                    >
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                                fontWeight: 600,
                                flex: 1,
                                minWidth: 0,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {article.source.name || 'Unknown Source'}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ whiteSpace: 'nowrap' }}
                        >
                            {article.publishedAt
                                ? new Date(article.publishedAt).toLocaleDateString('id-ID', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                })
                                : '-'}
                        </Typography>
                    </Box>
                </CardContent>
            </CardActionArea>
        </Card>
    );
};

export default NewsCard;