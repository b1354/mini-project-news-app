import { useState, type ReactNode } from 'react';

import {
    Box,
    useMediaQuery,
} from '@mui/material';

import { useTheme } from '@mui/material/styles';

import Sidebar from '@/components/sidebar/Sidebar';
import MobileSidebar from '@/components/sidebar/MobileSidebar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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
    activePage = 'home',
    bookmarkCount = 0,
    onNavigate,
}: LayoutProps) {
    const theme = useTheme();

    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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
                    sidebarCollapsed={sidebarCollapsed}
                    onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
                />
                <Box
                    component="main"
                    sx={{
                        flex: 1,
                        width: '100%',
                        maxWidth: 1800,
                        mx: 'auto',
                        p: {
                            xs: 2,
                            sm: 3,
                            md: 4,
                        },
                        boxSizing: 'border-box',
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
                        width: sidebarCollapsed
                            ? COLLAPSED_WIDTH
                            : SIDEBAR_WIDTH,
                        flexShrink: 0,
                        transition: 'width 0.2s ease',
                        borderColor: 'divider',
                    }}
                >
                    <Sidebar
                        collapsed={sidebarCollapsed}
                        activePage={activePage}
                        bookmarkCount={bookmarkCount}
                        onNavigate={onNavigate}
                    />
                </Box>
            )}

            {/* Mobile Sidebar */}
            {isMobile && (
                <MobileSidebar
                    open={sidebarCollapsed}
                    onClose={() => setSidebarCollapsed(false)}
                    activePage={activePage}
                    bookmarkCount={bookmarkCount}
                    onNavigate={onNavigate}
                    onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
                />
            )}
        </Box>
    );
}
