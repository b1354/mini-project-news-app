import { Box, Typography } from '@mui/material'

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                px: { xs: 2, sm: 3, md: 4 },
                py: 2,
                borderTop: 1,
                borderColor: 'divider',
                bgcolor: 'background.paper',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 1,
                }}
            >
                <Typography variant="caption" color="text.secondary">
                    © {new Date().getFullYear()} B1354 News Terminal
                </Typography>

                <Typography variant="caption" color="text.secondary">
                    Powered by NewsAPI
                </Typography>
            </Box>
        </Box>
    )
}

export default Footer