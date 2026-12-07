import { Box } from '@mui/material';
import { SidebarContent } from './SidebarContent';

interface SidebarProps {
    activePage?: string;
    bookmarkCount?: number;
    collapsed?: boolean;
    onNavigate?: (page: string) => void;
}

const Sidebar = ({
    activePage = 'home',
    bookmarkCount = 0,
    collapsed = false,
    onNavigate,
}: SidebarProps) => {
    return (
        <Box
            sx={{
                width: '100%',
                minWidth: 0,
                height: '100%',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'background.paper',
                borderLeft: collapsed ? 0 : 1,
                borderColor: 'divider',
                p: collapsed ? 0 : 2.5,
                boxSizing: 'border-box',
                transition: 'padding 0.2s ease',
                overflow: 'hidden',
            }}
        >
            {!collapsed && (
                <SidebarContent
                    activePage={activePage}
                    bookmarkCount={bookmarkCount}
                    collapsed={collapsed}
                    mobile={false}
                    onNavigate={onNavigate}
                />
            )}
        </Box>
    );
};

export default Sidebar;