import {
    Box,
    Typography,
    ListItemButton,
    Divider,
    Tooltip
} from '@mui/material';

import {
    Close,
} from '@mui/icons-material';

interface SidebarContentProps {
    activePage?: string;
    bookmarkCount?: number;
    collapsed?: boolean;
    mobile?: boolean;
    onNavigate?: (page: string) => void;
    onClose?: () => void;
    onToggleCollapse?: () => void;
}

export const SidebarContent = ({
    collapsed = false,
    mobile = false,
    onToggleCollapse,
}: SidebarContentProps) => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'auto' }}>
            {/* Header */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: mobile ? 'space-between' : 'space-between',
                    mb: 4,
                    mt: 1,
                    minHeight: 40,
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: '100%',
                        px: 2
                    }}
                >
                    {!collapsed && (
                        <Typography sx={{
                            fontWeight: 800,
                            width: '100%'
                        }} noWrap>
                            B1354 / News Terminal
                        </Typography>
                    )}
                    {mobile && onToggleCollapse && (
                        <Tooltip title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
                            <ListItemButton
                                onClick={onToggleCollapse}
                                sx={{ p: 0.5, borderRadius: 1 }}
                                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                            >
                                <Close />
                            </ListItemButton>
                        </Tooltip>
                    )}
                </Box>
            </Box>

            <Divider sx={{ my: 2 }} />
        </Box>
    );
};

export default SidebarContent;