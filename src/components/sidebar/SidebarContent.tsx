import {
    Box,
    ListItemButton,
    Tooltip
} from '@mui/material';

import {
    ChevronLeftRounded,
    Close,
} from '@mui/icons-material';

import { ArticleDetailSidebar } from './ArticleDetailSidebar';
import { DashboardSidebar } from './DashboardSidebar';
import type { Article } from '@/types/article';
import { useAppDispatch } from '@/store/redux-hook';
import { setActiveArticels } from '@/store/article-slice';

interface SidebarContentProps {
    bookmarkCount?: number;
    collapsed?: boolean;
    mobile?: boolean;
    onNavigate?: (page: string) => void;
    onClose?: () => void;
    onToggleCollapse?: () => void;
    selectedArticle?: Article | null;
    onArticleClose?: () => void;
    onBookmark?: (article: Article) => void;
    isBookmarked?: boolean;
    onShare?: (article: Article) => void;
    totalArticles?: number;
    totalBookmarks?: number;
    topSources?: Array<{ name: string; count: number; percentage: number }>;
}

export const SidebarContent = ({
    mobile = false,
    onToggleCollapse,
    selectedArticle = null,
    onArticleClose = () => { },
    onBookmark,
    isBookmarked = false,
    onShare,
    totalArticles = 0,
    totalBookmarks = 0,
    topSources = [],
}: SidebarContentProps) => {
    const dispatch = useAppDispatch();
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                minHeight: 0,
                overflow: 'auto',
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: selectedArticle ? 'space-between' : 'flex-end',
                    px: 2,
                    py: 1,
                    width: '100%',
                    flexShrink: 0,
                }}
            >
                {!mobile && selectedArticle && (
                    <Tooltip title="Return to Dashboard">
                        <ListItemButton
                            onClick={() => dispatch(setActiveArticels(null))}
                            sx={{
                                p: 0.5,
                                borderRadius: 1,
                                flex: '0 0 auto',
                            }}
                            aria-label="Return to Dashboard"
                        >
                            <ChevronLeftRounded />
                        </ListItemButton>
                    </Tooltip>
                )}

                {mobile && onToggleCollapse && (
                    <>
                        {selectedArticle && (
                            <Tooltip title="Return to Dashboard">
                                <ListItemButton
                                    onClick={() => dispatch(setActiveArticels(null))}
                                    sx={{
                                        p: 0.5,
                                        borderRadius: 1,
                                        flex: '0 0 auto',
                                    }}
                                    aria-label="Return to Dashboard"
                                >
                                    <ChevronLeftRounded />
                                </ListItemButton>
                            </Tooltip>
                        )}


                        <Tooltip title="Close sidebar">
                            <ListItemButton
                                onClick={onToggleCollapse}
                                sx={{
                                    p: 0.5,
                                    borderRadius: 1,
                                    flex: '0 0 auto',
                                }}
                                aria-label="Close sidebar"
                            >
                                <Close />
                            </ListItemButton>
                        </Tooltip>
                    </>
                )}
            </Box>

            {/* Content Area */}
            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {selectedArticle ? (
                    <ArticleDetailSidebar
                        article={selectedArticle}
                        onClose={onArticleClose}
                        onBookmark={onBookmark}
                        isBookmarked={isBookmarked}
                        onShare={onShare}
                    />
                ) : (
                    <DashboardSidebar
                        totalArticles={totalArticles}
                        totalBookmarks={totalBookmarks}
                        topSources={topSources}
                    />
                )}
            </Box>
        </Box>
    );
};

export default SidebarContent;