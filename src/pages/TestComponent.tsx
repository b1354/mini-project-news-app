
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  TextField,
  Switch,
  Checkbox,
  Radio,
  Slider,
  Divider,
  Alert,
  Paper,
  Stack,
  Tabs,
  Tab,
  LinearProgress,
  CircularProgress,
} from '@mui/material';

import FavoriteIcon from '@mui/icons-material/Favorite';

import CImage from '@/components/UI/CImage';
import CSearchbar from '@/components/UI/CSearchbar'
import NewsFeed from '@/components/news/NewsFeed';

export default function ThemePreviewPage() {
  return (
    <Box>
      {/* App Bar */}
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <CSearchbar />
        <Stack spacing={4}>
          {/* Typography */}
          <Box>
            <Typography variant="overline">
              Typography
            </Typography>

            <Typography variant="h1">
              Heading 1
            </Typography>

            <Typography variant="h2">
              Heading 2
            </Typography>

            <Typography variant="h4">
              Heading 4
            </Typography>

            <Typography variant="body1">
              Body text preview. Lorem ipsum dolor sit
              amet consectetur adipisicing elit.
            </Typography>

            <Typography color="text.secondary">
              Secondary text preview.
            </Typography>
          </Box>

          <Divider />

          {/* Buttons */}
          <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Buttons
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              useFlexGap
              sx={{ flexWrap: 'wrap' }}
            >
              <Button variant="contained">
                Primary
              </Button>

              <Button variant="outlined">
                Outlined
              </Button>

              <Button variant="text">
                Text Button
              </Button>

              <Button variant="contained" color="secondary">
                Secondary
              </Button>

              <Button variant="contained" disabled>
                Disabled
              </Button>
            </Stack>
          </Box>

          <Divider />

          {/* Cards */}
          <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Cards
            </Typography>

            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={2}
              sx={{ alignItems: 'stretch' }}
            >
              <Card sx={{ flex: 1 }}>
                <CardContent>
                  <Typography variant="overline">
                    Featured
                  </Typography>

                  <Typography variant="h5">
                    Sample Card
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    Preview card background, typography,
                    and shadow.
                  </Typography>

                  <Button variant="contained">
                    Read More
                  </Button>
                </CardContent>
              </Card>

              <Paper
                elevation={0}
                sx={{ flex: 1, p: 3 }}
              >
                <Typography variant="h6">
                  Paper Surface
                </Typography>

                <Typography color="text.secondary">
                  Surface and elevation preview.
                </Typography>
              </Paper>
            </Stack>
          </Box>

          <Divider />

          {/* Inputs */}
          <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Form Controls
            </Typography>

            <Stack spacing={3}>
              <TextField
                label="Username"
                placeholder="Enter username"
                fullWidth
              />

              <TextField
                label="Password"
                type="password"
                fullWidth
              />

              <Stack
                spacing={1}
                useFlexGap
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <Checkbox defaultChecked />
                <Radio defaultChecked />
                <Switch defaultChecked />
                <Typography>Control Preview</Typography>
              </Stack>

              <Slider defaultValue={40} />
            </Stack>
          </Box>

          <Divider />

          {/* Chips */}
          <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Chips & Badges
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: 'wrap' }}
            >
              <Chip label="Default" />
              <Chip label="Primary" color="primary" />
              <Chip label="Secondary" color="secondary" />
              <Chip label="Outlined" variant="outlined" />
              <Chip
                icon={<FavoriteIcon />}
                label="Favorite"
              />
            </Stack>
          </Box>

          <Divider />

          {/* Alerts */}
          <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Alerts
            </Typography>

            <Stack spacing={2}>
              <Alert severity="success">
                Success message
              </Alert>

              <Alert severity="info">
                Information message
              </Alert>

              <Alert severity="warning">
                Warning message
              </Alert>

              <Alert severity="error">
                Error message
              </Alert>
            </Stack>
          </Box>

          <Divider />

          {/* Tabs */}
          <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Navigation
            </Typography>

            <Tabs
              value={0}
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab label="Overview" />
              <Tab label="Articles" />
              <Tab label="Settings" />
            </Tabs>
          </Box>

          <Divider />

          {/* Progress */}
          <Box>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Progress
            </Typography>

            <Stack spacing={2}>
              <LinearProgress
                variant="determinate"
                value={60}
              />

              <Box>
                <CircularProgress />
              </Box>
            </Stack>
          </Box>

          <Box sx={{ width: '100%', maxWidth: 600, height: 300 }}>
            <CImage
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
              alt="Nature"
              width="100%"
              height="100%"
              objectFit="cover"
              borderRadius={2}
            />
          </Box>

          <NewsFeed />
        </Stack>
      </Container>
    </Box>
  );
}
