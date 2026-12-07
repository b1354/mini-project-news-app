import { Drawer } from '@mui/material';
import { SidebarContent } from './SidebarContent';

interface MobileSidebarProps {
    open: boolean;
    activePage?: string;
    bookmarkCount?: number;
    onNavigate?: (page: string) => void;
    onClose?: () => void;
    onToggleCollapse?: () => void;
}

const MobileSidebar = ({
    open,
    activePage = 'home',
    bookmarkCount = 0,
    onNavigate,
    onClose,
    onToggleCollapse,
}: MobileSidebarProps) => {
    if (!open) return null;

    return (
        <Drawer
            variant="temporary"
            anchor="right"
            open={open}
            onClose={onClose}
            ModalProps={{
                keepMounted: true,
            }}
            sx={{
                '& .MuiDrawer-paper': {
                    width: '100vw',
                    maxWidth: '100vw',
                    boxSizing: 'border-box',
                    height: '100vh',
                    maxHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                },
            }}
        >
            <SidebarContent
                activePage={activePage}
                bookmarkCount={bookmarkCount}
                collapsed={false}
                mobile={true}
                onNavigate={onNavigate}
                onClose={onClose}
                onToggleCollapse={onToggleCollapse}
            />
        </Drawer>
    );
};

export default MobileSidebar;