import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { GitHub, LinkedIn, Email } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 5,
        py: 1,
        px: 1,
        textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.1))',
      
        backdropFilter: 'blur(6px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        borderRadius:'100px',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Typography
        variant="h6"
        sx={{ fontWeight: 'bold', color: 'white', mb: 1 }}
      >
        Ashraf Halawa
      </Typography>

      <Box>
        <IconButton
          component="a"
          href="https://github.com/Halawa2030"
          target="_blank"
          rel="noopener"
          sx={{ color: 'white', mx: 1 }}
        >
          <GitHub />
        </IconButton>

        <IconButton
          component="a"
          href="https://www.linkedin.com/in/ashraf-halawa/"
          target="_blank"
          rel="noopener"
          sx={{ color: 'white', mx: 1 }}
        >
          <LinkedIn />
        </IconButton>

        <IconButton
          component="a"
          href="mailto:ashraf.m.halawa@gmail.com"
          sx={{ color: 'white', mx: 1 }}
        >
          <Email />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Footer;
