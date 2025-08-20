import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Box,
  Divider,
  Typography,
} from '@mui/material';
import {
  Home,
  Info,
  Work,
  ContactMail,
  Brightness4,
  Brightness7,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { text: 'Home', icon: <Home />, path: '/' },
  { text: 'About', icon: <Info />, path: '/about' },
  { text: 'Projects', icon: <Work />, path: '/projects' },
  { text: 'Contact', icon: <ContactMail />, path: '/contact' },
];

const Sidebar = ({ darkMode, toggleDarkMode }) => {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 240,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: 240,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        },
      }}
    >
      <Box>
  
        <Box sx={{ p: 2, textAlign: 'center' }}>
          <Typography variant="h6" fontWeight="bold">
           Halawa
          </Typography>
        </Box>

        <Divider />

        {/* Navigation Links */}
        <List>
          {navItems.map((item) => (
            <ListItem
              button
              key={item.text}
              component={Link}
              to={item.path}
              selected={location.pathname === item.path}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Bottom: زر تغيير الثيم */}
      <Box sx={{ textAlign: 'center', p: 2 }}>
        <IconButton onClick={toggleDarkMode} color="inherit">
          {darkMode ? <Brightness7 /> : <Brightness4 />}
        </IconButton>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
