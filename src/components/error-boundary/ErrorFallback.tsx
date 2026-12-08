
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
  Divider,
} from '@mui/material';

import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';

interface ErrorFallbackProps {
  error?: Error;
  resetError: () => void;
}

const ErrorFallback = ({
  error,
  resetError,
}: ErrorFallbackProps) => {
  return (
    <Box
      role="alert"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4,
        bgcolor: 'background.default',
        backgroundImage: (theme) =>
          `linear-gradient(${theme.palette.divider}22 1px, transparent 1px),
           linear-gradient(90deg, ${theme.palette.divider}22 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            p: { xs: 3, sm: 5 },
            border: 1,
            borderColor: 'divider',
            borderRadius: 3,
            bgcolor: 'background.paper',
            boxShadow: (theme) =>
              `0 0 35px ${theme.palette.primary.main}12`,
          }}
        >
          {/* Accent */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: 4,
              bgcolor: 'error.main',
            }}
          />

          <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
            {/* Status */}
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: 'center',
                color: 'error.main',
              }}
            >
              <TerminalRoundedIcon fontSize="small" />

              <Typography
                variant="overline"
                sx={{
                  fontFamily: '"Oxanium", sans-serif',
                  fontWeight: 700,
                  letterSpacing: 2,
                }}
              >
                SYSTEM FAILURE // 500
              </Typography>
            </Stack>

            {/* Icon */}
            <Box
              sx={{
                width: 72,
                height: 72,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 2,
                color: 'error.main',
                bgcolor: 'error.main',
                backgroundColor: (theme) =>
                  `${theme.palette.error.main}15`,
                border: 1,
                borderColor: 'error.main',
              }}
            >
              <ErrorOutlineRoundedIcon sx={{ fontSize: 42 }} />
            </Box>

            {/* Heading */}
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: '"Oxanium", sans-serif',
                  fontWeight: 800,
                  mb: 1,
                }}
              >
                Something went wrong
              </Typography>

              <Typography color="text.secondary">
                An unexpected error interrupted the system.
                You can attempt to recover and continue.
              </Typography>
            </Box>

            {/* Error detail */}
            <Box
              sx={{
                width: '100%',
                p: 2,
                borderRadius: 1.5,
                bgcolor: 'action.hover',
                border: 1,
                borderColor: 'divider',
              }}
            >
              <Typography
                variant="caption"
                color="error.main"
                sx={{
                  display: 'block',
                  fontFamily: 'monospace',
                  mb: 1,
                }}
              >
                ERROR_MESSAGE
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  fontFamily: 'monospace',
                  overflowWrap: 'anywhere',
                }}
              >
                {error?.message ??
                  'An unexpected error occurred.'}
              </Typography>
            </Box>

            <Divider sx={{ width: '100%' }} />

            {/* Actions */}
            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                width: '100%',
                flexWrap: 'wrap',
              }}
            >
              <Button
                variant="contained"
                color="primary"
                startIcon={<ReplayRoundedIcon />}
                onClick={resetError}
                sx={{
                  fontWeight: 700,
                }}
              >
                Try Again
              </Button>

              <Button
                variant="outlined"
                color="inherit"
                onClick={() => {window.location.reload()}}
              >
                Reload Page
              </Button>
            </Stack>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                fontFamily: 'monospace',
                letterSpacing: 1,
              }}
            >
              B1354 TERMINAL // RECOVERY MODE
            </Typography>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default ErrorFallback;
