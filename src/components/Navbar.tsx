import { Box, IconButton, Tooltip } from '@mui/material';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import ThemeSelector from './ThemeSelector';

interface NavbarProps {
    sidebarCollapsed?: boolean;
    onToggleSidebar?: () => void;
}

const Navbar = ({ sidebarCollapsed = false, onToggleSidebar }: NavbarProps) => {
    return (
        <Box
            component="nav"
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: 1,
                borderColor: 'divider',
                py: 1,
                px: 2,
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {/* <Tooltip title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
                    <IconButton
                        onClick={() => dispatch(toggleTheme())}
                        aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                        size="small"
                    >
                        {mode === 'light' ? (
                            <Brightness4RoundedIcon />
                        ) : (
                            <Brightness7RoundedIcon />
                        )}
                    </IconButton>
                </Tooltip> */}

                <ThemeSelector />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {onToggleSidebar && (
                    <Tooltip title={sidebarCollapsed ? 'Show sidebar' : 'Hide sidebar'}>
                        <IconButton
                            onClick={onToggleSidebar}
                            aria-label={sidebarCollapsed ? 'Show sidebar' : 'Hide sidebar'}
                            size="small"
                        >
                            {!sidebarCollapsed ? (
                                <ChevronLeftRoundedIcon />
                            ) : (
                                <ChevronRightRoundedIcon />
                            )}
                        </IconButton>
                    </Tooltip>
                )}
            </Box>
        </Box>
    );
};

export default Navbar;