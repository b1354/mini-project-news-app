import {
    IconButton,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Tooltip,
    Divider,
    Box,
    Stack,
    type Theme,
} from '@mui/material';

import { type SystemStyleObject } from '@mui/system'

import CheckIcon from '@mui/icons-material/Check';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import InvertColors from '@mui/icons-material/InvertColors';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from '@/store';
import { setTheme, setMode } from '@/store/theme-slice';
import type { ThemeName, ThemeMode } from '@/themes';
import themes from '@/themes';

const themeOptions: { value: ThemeName; label: string }[] = [
    { value: 'classic', label: 'Classic' },
    { value: 'newspaper', label: 'Newspaper' },
    { value: 'noir', label: 'Noir' },
    { value: 'cyber', label: 'Cyber' },
];

const modeOptions: {
    value: ThemeMode;
    label: string;
    icon: React.ReactNode;
}[] = [
        {
            value: 'light',
            label: 'Light',
            icon: <LightModeOutlined fontSize="small" />,
        },
        {
            value: 'dark',
            label: 'Dark',
            icon: <DarkModeOutlined fontSize="small" />,
        },
    ];

// Helper to get preview colors for a theme
const getThemePreviewColors = (themeName: ThemeName, mode: ThemeMode) => {
    const theme = themes[themeName][mode];
    const palette = theme.palette;
    return {
        primary: palette.primary.main,
        background: palette.background.default,
        paper: palette.background.paper,
        secondary: palette.secondary.main,
    };
};

// Color preview dot component
const ColorDot = ({ color, size = 12, sx }: { color: string; size?: number; sx?: SystemStyleObject<Theme> }) => (
    <Box
        sx={{
            width: size,
            height: size,
            borderRadius: '50%',
            backgroundColor: color,
            border: '1px solid',
            borderColor: 'white',
            flexShrink: 0,
            ...sx
        }}
    />
);

const ThemeSelector = () => {
    const dispatch = useDispatch();

    const { theme: currentTheme, mode: currentMode } = useSelector(
        (state: RootState) => state.theme
    );

    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    const open = Boolean(anchorEl);

    const handleSelectTheme = (theme: ThemeName) => {
        dispatch(setTheme(theme));
    };

    const handleSelectMode = (mode: ThemeMode) => {
        dispatch(setMode(mode));
    };

    return (
        <>
            <Tooltip title="Change Appearance">
                <IconButton
                    onClick={(event) => {setAnchorEl(event.currentTarget)}}
                >
                    <InvertColors />
                </IconButton>
            </Tooltip>

            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={() => {setAnchorEl(null)}}
                slotProps={{
                    paper: {
                        sx: {
                            minWidth: 240,
                        },
                    },
                }}
            >
                {/* Color Mode */}
                {modeOptions.map((option) => (
                    <MenuItem
                        key={option.value}
                        selected={currentMode === option.value}
                        onClick={() =>{ handleSelectMode(option.value)}}
                    >
                        <ListItemIcon>
                            {option.icon}
                        </ListItemIcon>

                        <ListItemText>{option.label}</ListItemText>

                        {currentMode === option.value && (
                            <CheckIcon fontSize="small" />
                        )}
                    </MenuItem>
                ))}

                <Divider />

                {/* Theme Selection */}
                {themeOptions.map((option) => {
                    const previewColors = getThemePreviewColors(option.value, currentMode);
                    return (
                        <MenuItem
                            key={option.value}
                            selected={currentTheme === option.value}
                            onClick={() => {handleSelectTheme(option.value)}}
                        >
                            <ListItemIcon>
                                {currentTheme === option.value && (
                                    <CheckIcon fontSize="small" />
                                )}
                            </ListItemIcon>

                            <ListItemText>{option.label}</ListItemText>

                            <Stack direction="row" sx={{ ml: 'auto' }}>
                                <ColorDot color={previewColors.primary} size={15} sx={{zIndex: 1}}/>
                                <ColorDot color={previewColors.secondary} size={15} sx={{marginLeft: -0.5,}}/>
                            </Stack>
                        </MenuItem>
                    );
                })}
            </Menu>
        </>
    );
};

export default ThemeSelector;