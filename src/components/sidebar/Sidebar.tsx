import { Box } from '@mui/material';
import { SidebarContent } from './SidebarContent';
import type { Article } from '@/types/article';

interface SidebarProps {
    bookmarkCount?: number;
    collapsed?: boolean;
    selectedArticle?: Article | null | undefined;
    onNavigate?: (page: string) => void;
}

const Sidebar = ({
    bookmarkCount = 0,
    collapsed = false,
    selectedArticle,
    onNavigate,
}: SidebarProps) => {
    return (
        <Box
            sx={{
                width: '100%',
                minWidth: 0,
                height: '100vh',
                position: 'sticky',
                top: 0,
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'background.paper',
                borderLeft: collapsed ? 0 : 1,
                borderColor: 'divider',
                p: collapsed ? 0 : 2.5,
                boxSizing: 'border-box',
                transition: 'padding 0.2s ease',
                overflowY: 'auto',
                overflowX: 'hidden',
            }}
        >
            {!collapsed && (
                <SidebarContent
                    bookmarkCount={bookmarkCount}
                    collapsed={collapsed}
                    mobile={false}
                    onNavigate={onNavigate}
                    selectedArticle={selectedArticle}
                />
            )}
        </Box>
    );
};

export default Sidebar;