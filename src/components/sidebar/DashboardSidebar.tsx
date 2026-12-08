import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAppSelector } from '@/store/redux-hook';
import { getArticleStats } from '@/utils/article-stats';

import {
    Box,
    Typography,
    Divider,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
} from '@mui/material';

import {
    Article as ArticleIcon,
    Bookmark as BookmarkIcon,
    Source as SourceIcon,
    TrendingUp,
} from '@mui/icons-material';

export const DashboardSidebar = () => {
    const queryClient = useQueryClient();

    const bookmarks = useAppSelector(
        (state) => state.article.bookmarks
    );

    const [articleStats, setArticleStats] = useState(
        () => getArticleStats(queryClient)
    );

    // Update statistik saat React Query cache berubah
    useEffect(() => {
        const updateStats = () => {
            setArticleStats(getArticleStats(queryClient));
        };

        const unsubscribe = queryClient
            .getQueryCache()
            .subscribe(updateStats);

        // Update juga ketika component pertama kali dipasang
        updateStats();

        return unsubscribe;
    }, [queryClient]);

    const {
        totalArticles,
        totalSources,
        topSources,
    } = articleStats;

    const totalBookmarks = bookmarks.length;

    const stats = [
        {
            label: 'Total Articles',
            value: totalArticles,
            icon: <ArticleIcon sx={{ fontSize: 28 }} />,
            color: 'primary',
        },
        {
            label: 'Bookmarks',
            value: totalBookmarks,
            icon: <BookmarkIcon sx={{ fontSize: 28 }} />,
            color: 'secondary',
        },
        {
            label: 'Sources',
            value: totalSources,
            icon: <SourceIcon sx={{ fontSize: 28 }} />,
            color: 'success',
        },
    ];

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                overflow: 'auto',
                p: 2,
            }}
        >
            {/* Header */}
            <Box sx={{ mb: 3 }}>
                <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ fontWeight: 700 }}
                >
                    Dashboard
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    Overview of your news feed
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 2,
                    mb: 3,
                }}
            >
                {stats.map((stat) => (
                    <Box
                        key={stat.label}
                        sx={{
                            flex: '1 1 280px',
                            minWidth: 280,
                            maxWidth: '100%',
                        }}
                    >
                        <Card
                            sx={{
                                height: '100%',
                                borderLeft: 4,
                                borderLeftColor: `${stat.color}.main`,
                                transition:
                                    'transform 0.2s ease, box-shadow 0.2s ease',
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: 3,
                                },
                            }}
                        >
                            <CardContent>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'flex-start',
                                    }}
                                >
                                    <Box>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            gutterBottom
                                        >
                                            {stat.label}
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            sx={{
                                                fontWeight: 700,
                                                lineHeight: 1,
                                            }}
                                        >
                                            {stat.value}
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            color: `${stat.color}.main`,
                                            opacity: 0.8,
                                        }}
                                    >
                                        {stat.icon}
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Box>
                ))}
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Top Sources */}
            <Box>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 2,
                    }}
                >
                    <Typography
                        variant="subtitle1"
                        sx={{
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                        }}
                    >
                        <TrendingUp sx={{ fontSize: 20 }} />
                        Top Sources
                    </Typography>
                </Box>

                <List
                    dense
                    disablePadding
                    sx={{
                        maxHeight: 300,
                        overflow: 'auto',
                    }}
                >
                    {topSources.length > 0 ? (
                        topSources.map((source, index) => (
                            <ListItem
                                key={source.name}
                                sx={{
                                    py: 1,
                                    borderBottom:
                                        index < topSources.length - 1
                                            ? 1
                                            : 0,
                                    borderColor: 'divider',
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 40,
                                        color: 'text.secondary',
                                    }}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontWeight: 600,
                                            color: 'primary.main',
                                        }}
                                    >
                                        #{index + 1}
                                    </Typography>
                                </ListItemIcon>

                                <ListItemText
                                    primary={
                                        <Typography
                                            variant="body2"
                                            sx={{ fontWeight: 500 }}
                                        >
                                            {source.name}
                                        </Typography>
                                    }
                                    secondary={
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {source.count} articles
                                        </Typography>
                                    }
                                />

                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        minWidth: 100,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            flex: 1,
                                            height: 6,
                                            borderRadius: 3,
                                            bgcolor: 'action.hover',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                height: '100%',
                                                width: `${String(source.percentage)}%`,
                                                bgcolor: 'primary.main',
                                                borderRadius: 3,
                                                transition:
                                                    'width 0.5s ease-out',
                                            }}
                                        />
                                    </Box>

                                    <Typography
                                        variant="caption"
                                        sx={{
                                            fontWeight: 600,
                                            color: 'primary.main',
                                            minWidth: 40,
                                            textAlign: 'right',
                                        }}
                                    >
                                        {source.percentage}%
                                    </Typography>
                                </Box>
                            </ListItem>
                        ))
                    ) : (
                        <ListItem sx={{ py: 3, textAlign: 'center' }}>
                            <ListItemText
                                primary={
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        No sources available
                                    </Typography>
                                }
                            />
                        </ListItem>
                    )}
                </List>
            </Box>
        </Box>
    );
};

export default DashboardSidebar;