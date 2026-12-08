import { type ReactNode } from 'react';

import { Box } from '@mui/material';
import Sidebar from '@/components/sidebar/Sidebar';
import MobileSidebar from '@/components/sidebar/MobileSidebar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBreakpoint } from '@/hooks';
import { useAppDispatch, useAppSelector } from '@/store/redux-hook';
import { toggleSidebar } from '@/store/sidebar-slice';

interface LayoutProps {
    children: ReactNode;
    activePage?: string;
    bookmarkCount?: number;
    onNavigate?: (page: string) => void;
}

const SIDEBAR_WIDTH = 350;
const COLLAPSED_WIDTH = 0; // Full collapse

export default function Layout({
    children,
    bookmarkCount = 0,
    onNavigate,
}: LayoutProps) {
    const { open } = useAppSelector((state) => state.sidebar)
    const { isMobile } = useBreakpoint();
    const { activeArticles } = useAppSelector((state) => state.article)

    const dispatch = useAppDispatch()

    return (
        <Box
            sx={{
                display: 'flex',
                position: 'relative',
                minHeight: '100vh',
                bgcolor: 'background.default',
                color: 'text.primary',
            }}
        >
            {/* Main Layout */}
            <Box
                sx={{
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Navbar
                    sidebarCollapsed={open}
                    onToggleSidebar={() => dispatch(toggleSidebar())}
                />
                <Box
                    component="main"
                    sx={{
                        width: '100%',
                        minHeight: '100vh',
                        maxWidth: 1800,
                        mx: 'auto',
                        p: {
                            xs: 2,
                            sm: 3,
                            md: 4,
                        },
                        boxSizing: 'border-box',

                        display: 'flex',
                        flexDirection: 'column',
                        gap: {
                            xs: 4,
                            md: 6,
                        },
                    }}
                >
                    {children}
                </Box>
                <Footer />
            </Box>

            {/* Desktop Sidebar - Right side */}
            {!isMobile && (
                <Box
                    sx={{
                        width: !open
                            ? COLLAPSED_WIDTH
                            : SIDEBAR_WIDTH,
                        flexShrink: 0,
                        transition: 'width 0.2s ease',
                        borderColor: 'divider',
                    }}
                >
                    <Sidebar
                        collapsed={!open}
                        selectedArticle={activeArticles}
                        bookmarkCount={bookmarkCount}
                        onNavigate={onNavigate}
                    />
                </Box>
            )}

            {/* Mobile Sidebar */}
            {isMobile && (
                <MobileSidebar
                    open={open}
                    bookmarkCount={bookmarkCount}
                    onNavigate={onNavigate}
                    selectedArticle={activeArticles}
                    onToggleCollapse={() => dispatch(toggleSidebar())}
                />
            )}
        </Box>
    );
}
