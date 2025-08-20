import React, { useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box, Toolbar } from '@mui/material';
import { Routes, Route } from 'react-router-dom';
import Footer from './pages/footer';

import TopNavbar from './pages/TopNavbar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const App = () => {
  const [darkMode, setDarkMode] = useState(true);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
    typography: {
      fontFamily: 'Poppins, sans-serif',
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          backgroundImage: 'url("https://png.pngtree.com/thumb_back/fh260/background/20240610/pngtree-computer-of-a-programmer-with-lines-code-of-software-image_15746003.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          position: 'relative',
        }}
      >
        {/* طبقة تغطية سوداء شفافة */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            bgcolor: 'rgba(0, 0, 0, 0.6)',
            zIndex: 0,
          }}
        />

        {/* محتوى الموقع فوق الخلفية */}
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <TopNavbar />
          <Toolbar />
          <Box component="main" sx={{ p: 3, minHeight: '100vh' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
            <Footer />

          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;
