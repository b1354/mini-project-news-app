
import {
    Box,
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
    type SxProps,
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

import { useState, useRef, useEffect } from 'react';

export interface SearchCategory {
    value: string;
    label: string;
}

interface SearchBarProps {
    categories?: SearchCategory[];
    onSearch?: (query: string, category: string) => void;
    placeholder?: string;
    sx?: SxProps;
}

const defaultCategories: SearchCategory[] = [
    { value: 'all', label: 'All' },
    { value: 'business', label: 'Business' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'general', label: 'General' },
    { value: 'health', label: 'Health' },
    { value: 'science', label: 'Science' },
    { value: 'sports', label: 'Sports' },
    { value: 'technology', label: 'Technology' },
];

const SearchBar = ({
    categories = defaultCategories,
    onSearch,
    placeholder = 'Search news...',
    sx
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
                alignItems: 'center',
                width: '100%',
                p: 1.5,
                px: 2,
                gap: 1.5,
                borderRadius: 1,
                transition: 'border-color 0.2s',
                '&:focus-within': {
                    borderColor: 'primary.main',
                },
                ...sx
            }}
        >
            {/* Category */}
            <FormControl
                size="small"
                sx={{
                    width: 160,
                    flexShrink: 0,
                }}
            >
                <InputLabel id="search-category-label">
                    Category
                </InputLabel>

                <Select
                    labelId="search-category-label"
                    id="search-category"
                    value={category}
                    label="Category"
                    onChange={(event) => setCategory(event.target.value)}
                    sx={{ border: '1px solid divider' }}
                >
                    {categories.map((item) => (
                        <MenuItem key={item.value} value={item.value}>
                            {item.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {/* Divider */}
            <Box
                sx={{
                    width: '1px',
                    height: 36,
                    bgcolor: 'divider',
                    flexShrink: 0,
                }}
            />

            {/* Search */}
            <TextField
                inputRef={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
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
                sx={{ borderColor: 'divider' }}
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
                                            onClick={() => setQuery('')}
                                        >
                                            <ClearIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                ) : (
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            px: 0.8,
                                            py: 0.3,
                                            border: 1,
                                            borderColor: 'divider',
                                            borderRadius: 1,
                                        }}
                                    >
                                        /
                                    </Typography>
                                )}
                            </InputAdornment>
                        ),
                    },
                }}
            />
        </Paper>
    );
};

export default SearchBar;
