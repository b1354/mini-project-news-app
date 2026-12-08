

import {
    Box,
    Button,
    TextField,
    InputAdornment,
    IconButton,
    MenuItem,
    Select,
    FormControl,
    Tooltip,
    Paper,
    InputLabel,
    Typography,
    type Theme,
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

import { useState, useRef, useEffect } from 'react';
import type { SystemStyleObject } from '@mui/system';

export interface SearchCategory {
    value: string;
    label: string;
}

interface SearchBarProps {
    categories?: SearchCategory[];
    onSearch?: (query: string, category: string) => void;
    placeholder?: string;
    sx?: SystemStyleObject<Theme>
}

const defaultCategories: SearchCategory[] = [
    { value: 'all', label: 'All' },
    { value: 'business', label: 'Business' },
    { value: 'technology', label: 'Tech' },
    { value: 'sports', label: 'Sports' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'health', label: 'Health' },
    { value: 'science', label: 'Science' },
];

const SearchBar = ({
    categories = defaultCategories,
    onSearch,
    placeholder = 'Search news...',
    sx,
}: SearchBarProps) => {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('all');

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement;

            const isTyping =
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable;

            if (event.key === '/' && !isTyping) {
                event.preventDefault();
                inputRef.current?.focus();
            }

            if (event.key === 'Escape') {
                inputRef.current?.blur();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const handleSearch = () => {
        onSearch?.(query.trim(), category);
    };

    return (
        <Paper
            variant="outlined"
            elevation={0}
            sx={{
                display: 'flex',
                // xs-sm: tumpuk vertikal, md ke atas: satu baris
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'stretch', md: 'center' },
                width: '100%',
                p: 1.5,
                px: 2,
                gap: 1.5,
                borderRadius: 1,
                transition: 'border-color 0.2s',
                '&:focus-within': {
                    borderColor: 'primary.main',
                },
                ...sx,
            }}
        >
            {/* Search: di mobile tampil paling atas */}
            <TextField
                inputRef={inputRef}
                value={query}
                onChange={(event) => {setQuery(event.target.value)}}
                onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                        handleSearch();
                    }
                }}
                placeholder={placeholder}
                label="Search"
                variant="outlined"
                size="small"
                fullWidth
                sx={{
                    order: { xs: 1, md: 3 },
                    minWidth: 0,
                }}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon fontSize="small" color="action" />
                            </InputAdornment>
                        ),
                        endAdornment: (
                            <InputAdornment position="end">
                                {query ? (
                                    <Tooltip title="Clear search">
                                        <IconButton
                                            size="small"
                                            onClick={() => {setQuery('')}}
                                        >
                                            <ClearIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                ) : (
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        sx={{
                                            // hint keyboard nggak relevan di layar sentuh/sempit
                                            display: { xs: 'none', lg: 'block' },
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        press{' '}
                                        <Box
                                            component="kbd"
                                            sx={{
                                                border: 1,
                                                borderColor: 'divider',
                                                borderRadius: 0.5,
                                                px: 0.5,
                                                py: 0.2,
                                                color: 'text.secondary',
                                            }}
                                        >
                                            /
                                        </Box>{' '}
                                        to search
                                    </Typography>
                                )}
                            </InputAdornment>
                        ),
                    },
                }}
            />

            {/* Category + Button: di mobile satu baris di bawah input */}
            <Box
                sx={{
                    display: 'contents',
                }}
            />

            <FormControl
                size="small"
                sx={{
                    order: { xs: 2, md: 1 },
                    width: { xs: '100%', md: 160 },
                    flexShrink: 0,
                }}
            >
                <InputLabel id="search-category-label">Category</InputLabel>

                <Select
                    labelId="search-category-label"
                    id="search-category"
                    value={category}
                    label="Category"
                    onChange={(event) => {setCategory(event.target.value)}}
                >
                    {categories.map((item) => (
                        <MenuItem key={item.value} value={item.value}>
                            {item.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {/* Divider: hanya di desktop */}
            <Box
                sx={{
                    order: 2,
                    width: '1px',
                    height: 36,
                    bgcolor: 'divider',
                    flexShrink: 0,
                    display: { xs: 'none', md: 'block' },
                }}
            />

            {/* Search Button */}
            <Button
                variant="contained"
                disableElevation
                onClick={handleSearch}
                startIcon={<SearchIcon />}
                sx={{
                    order: 4,
                    flexShrink: 0,
                    height: 40,
                    px: 3,
                    width: { xs: '100%', md: 'auto' },
                }}
            >
                Search
            </Button>
        </Paper>
    );
};

export default SearchBar;