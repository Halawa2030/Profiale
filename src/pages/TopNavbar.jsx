


import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Avatar,
  Typography,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  useMediaQuery,
  Slide,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useLocation } from 'react-router-dom';
import Avatarw from '../images/avatar.jpg';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

const TopNavbar = () => {
  const location = useLocation();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const drawerContent = (
    <Box
      sx={{
        width: 250,
        height: '100%',
        backdropFilter: 'blur(12px)',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 4,
      }}
    >
      <Avatar src={Avatarw} sx={{ width: 80, height: 80, mb: 1 }} />
      <Typography variant="h6" fontWeight="bold">
        Ashraf Halawa
      </Typography>

      <Divider sx={{ my: 3, width: '80%', backgroundColor: '#999' }} />

      <List sx={{ width: '100%' }}>
        {navItems.map((item) => (
          <ListItem
            button
            key={item.path}
            component={Link}
            to={item.path}
            onClick={toggleDrawer(false)}
            sx={{
              justifyContent: 'center',
              textAlign: 'center',
              transition: '0.3s',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
              },
              color:
                location.pathname === item.path ? '#ff4081' : 'white',
            }}
          >
            <ListItemText
              primary={
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {item.label}
                </Typography>
              }
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        color="transparent"
        elevation={0}
        sx={{
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Avatar src={Avatarw} alt="Ashraf Halawa" style={{marginLeft:"20px"}} sx={{ width: 45, height: 45 }} />

          {isMobile ? (
            <IconButton onClick={toggleDrawer(true)}>
              <MenuIcon sx={{ color: 'white' }} />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', gap: 2 }}>
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  sx={{
                    color:
                      location.pathname === item.path ? '#ff4081' : 'white',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    fontSize: '16px',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      width: '0%',
                      height: '2px',
                      left: 0,
                      bottom: 0,
                      backgroundColor: '#ff4081',
                      transition: '0.3s',
                    },
                    '&:hover::after': {
                      width: '100%',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer for Mobile */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        transitionDuration={400}
        PaperProps={{
          sx: {
            backgroundColor: 'transparent',
            boxShadow: 'none',
          },
        }}
      >
        <Slide direction="right" in={drawerOpen} mountOnEnter unmountOnExit>
          {drawerContent}
        </Slide>
      </Drawer>
    </>
  );
};

export default TopNavbar;
