
import halawa from '../images/avatar.jpg'
import React from 'react';
import {
  Box,
  Typography,
  Stack,
  Avatar,
  Grid,
  Chip,
  useTheme,
  Fade,
} from '@mui/material';
import { Code, EmojiObjects } from '@mui/icons-material';

const About = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 4 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 1200 }}>
        <Grid container spacing={6} alignItems="center" justifyContent="center">
          <Grid item xs={12} md={4}>
            <Fade in timeout={800}>
              <Avatar
                alt="Ashraf Halawa"
                src={halawa}
                sx={{
                  width: { xs: 150, md: 220 },
                  height: { xs: 150, md: 220 },
                  mx: 'auto',
                  border: `4px solid ${theme.palette.primary.main}`,
                  boxShadow: 4,
                }}
              />
            </Fade>
          </Grid>

          <Grid item xs={12} md={8}>
            <Typography
              variant="h3"
              fontWeight="bold"
              gutterBottom
              textAlign={{ xs: 'center', md: 'left' }}
            >
              I'm{' '}
              <span style={{ color: theme.palette.primary.main }}>
                Ashraf Halawa
              </span>
            </Typography>
            <Typography
              variant="h6"
              sx={{ mb: 2, maxWidth: 700, textAlign: { xs: 'center', md: 'left' }, mx: { xs: 'auto', md: 0 } }}
            >
              A Front-End Developer crafting beautiful, interactive, and responsive web interfaces with React, MUI, and modern technologies. My mission is to deliver clean code and smooth user experiences.
            </Typography>
          </Grid>
        </Grid>

        <Box sx={{ mt: 8 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            <Code fontSize="small" sx={{ mr: 1 }} />
            Skills & Technologies
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {[
              'React.js',
              'JavaScript',
              'HTML5',
              'CSS3',
              'Tailwind',
              'MUI',
              'Git/GitHub',
              'TypeScript',
              'Problem Solving',
              'Data Structures',
            ].map((skill, index) => (
              <Chip
                key={index}
                label={skill}
                color="primary"
                variant="outlined"
                sx={{
                  fontWeight: 'bold',
                  fontSize: '0.9rem',
                  my: 0.5,
                }}
              />
            ))}
          </Stack>
        </Box>

        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            <EmojiObjects fontSize="small" sx={{ mr: 1 }} />
            What I’m Working On
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 800, textAlign: { xs: 'center', md: 'left' }, mx: { xs: 'auto', md: 0 } }}>
            Currently building a beautiful Islamic app for prayer times, Quran recitation, and daily Azkar — using React, MUI, and Node.js backend with advanced features like audio download and local storage.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default About;
