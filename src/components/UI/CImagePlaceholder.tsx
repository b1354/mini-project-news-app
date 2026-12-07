import { Box, Typography } from '@mui/material';
import ImageNotSupportedOutlinedIcon from '@mui/icons-material/ImageNotSupportedOutlined';

const CImagePlaceholder = () => {
    return (
        <Box
            sx={{
                width: '100%',
                height: '100%',
                bgcolor: 'action.hover',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
                color: 'text.disabled',
            }}
        >
            <ImageNotSupportedOutlinedIcon sx={{ fontSize: 40 }} />

            <Typography variant="caption">
                No Image Available
            </Typography>
        </Box>
    );
};

export default CImagePlaceholder;