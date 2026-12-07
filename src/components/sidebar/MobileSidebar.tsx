import { Drawer } from '@mui/material';
import { SidebarContent } from './SidebarContent';
import type { Article } from '@/types/article';

interface MobileSidebarProps {
    open: boolean;
    selectedArticle?: Article | null | undefined;
    bookmarkCount?: number;
    onNavigate?: (page: string) => void;
    onClose?: () => void;
    onToggleCollapse?: () => void;
}

const MobileSidebar = ({
    open,
    selectedArticle,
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
                bookmarkCount={bookmarkCount}
                selectedArticle={selectedArticle}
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