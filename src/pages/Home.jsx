
import React from 'react';
import Avatart from '../images/avatar.jpg';
import {
  Box,
  Typography,
  Button,
  Stack,
  Avatar,
  IconButton,
  Divider
} from '@mui/material';
import { LinkedIn, GitHub, Facebook, WhatsApp } from '@mui/icons-material';
import About from './About';
import Projects from './Projects'; // تأكد إنك عامل export صح في الملف ده

const Home = () => {
  return (
    <>
      <Box
        sx={{
          minHeight: '85vh',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 2, md: 8 },
          flexDirection: { xs: 'column-reverse', md: 'row' },
          textAlign: { xs: 'center', md: 'left' },
          color: '#fff',
        }}
      >
        {/* Content */}
        <Box sx={{ maxWidth: 600 }}>
          {/* Social Icons */}
          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: { xs: 'center', md: 'flex-start' },
              mb: 2,
            }}
          >
            <IconButton
              href="https://www.linkedin.com/in/ashraf-halawa-3b2747345"
              target="_blank"
              sx={{ color: '#fff', border: '1px solid #fff' }}
            >
              <LinkedIn />
            </IconButton>

            <IconButton
              href="https://github.com/halawa2030"
              target="_blank"
              sx={{ color: '#fff', border: '1px solid #fff' }}
            >
              <GitHub />
            </IconButton>

            <IconButton
              href="https://www.facebook.com/share/16pbsxhmtr/?mibextid=wwXIfr"
              target="_blank"
              sx={{ color: '#fff', border: '1px solid #fff' }}
            >
              <Facebook />
            </IconButton>

            <IconButton
              href="https://wa.me/201097717014"
              target="_blank"
              sx={{ color: '#fff', border: '1px solid #fff' }}
            >
              <WhatsApp />
            </IconButton>
          </Stack>

          {/* Heading */}
          <Typography
            variant="h3"
            fontWeight="bold"
            gutterBottom
            sx={{ fontSize: { xs: '2rem', md: '3rem' } }}
          >
            Hi, I'm <span style={{ color: '#ff4081' }}>Ashraf</span>
          </Typography>

          <Typography
            variant="body1"
            sx={{ mb: 4, fontSize: { xs: '1rem', md: '1.2rem' } }}
          >
            I'm a passionate Front-End Developer crafting modern and responsive websites.
          </Typography>

          {/* Buttons */}
          <Stack
            direction="row"
            spacing={2}
            justifyContent={{ xs: 'center', md: 'flex-start' }}
          >
            <Button
              variant="contained"
              color="warning"
              size="large"
              href="https://wa.me/201097717014"
              target="_blank"
              style={{ borderRadius: '40px' }}
            >
              Hire Me
            </Button>
            <Button
              variant="outlined"
              color="warning"
              style={{ borderRadius: '70px' }}
              size="large"
              href="/resume.pdf"
              download
            >
              Download Resume
            </Button>
          </Stack>
        </Box>

        {/* Avatar */}
        <Box
          sx={{
            mb: { xs: 2, md: 0 },
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              borderRadius: '50%',
              padding: '5px',
              background: 'linear-gradient(45deg, #ff4081, #ff9800)',
              display: 'inline-block',
              boxShadow: '0 0 30px rgba(255, 64, 129, 0.6)',
              animation: 'float 4s ease-in-out infinite',
            }}
          >
            <Avatar
              alt="Ashraf Halawa"
              src={Avatart}
              sx={{ width: { xs: 180, md: 220 }, height: { xs: 180, md: 220 } }}
            />
          </Box>
        </Box>

        {/* Animation keyframes */}
        <style>
          {`
            @keyframes float {
              0% {
                transform: translateY(0) scale(1);
              }
              50% {
                transform: translateY(-10px) scale(1.05);
              }
              100% {
                transform: translateY(0) scale(1);
              }
            }
          `}
        </style>
      </Box>

      {/* باقي الأقسام تحت الهيرو مباشرة */}
      <Divider
      sx={{
        my: 4,
        borderColor: '#ff4081',
        width: '60%',
        marginX: 'auto',
        borderBottomWidth: 2,
        borderRadius: 5,
      }}
    />
      <About />
      <Divider
      sx={{
        my: 4,
        borderColor: '#ff4081',
        width: '60%',
        marginX: 'auto',
        borderBottomWidth: 2,
        borderRadius: 5,
      }}
    />
      <Projects />
    </>
  );
};

export default Home;
