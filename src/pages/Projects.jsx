

import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  useTheme,
} from '@mui/material';
import Project1 from '../images/Prohect.photo.1.png'
import Project2 from '../images/Photo2.Project.png'
import Project3 from '../images/Photo.3.png'
const Projects = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 8 },
        minHeight: '100vh',
      }}
    >
      <Typography variant="h3" fontWeight="bold" gutterBottom textAlign="center">
        Featured Projects
      </Typography>

      <Grid container spacing={4} justifyContent="center">

        {/* مشروع تطبيق أوقات الصلاة */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 6,
              borderRadius: 4,
              overflow: 'hidden',
            }}
          >
            <CardMedia
              component="img"
              height="180"
              image={Project1}
              alt="Prayer Times App"
            />
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom align='center' color='#3fcae3'>
                Prayer Times App
              </Typography>
              <Typography variant="body2" color="#a4cac9" align='center' style={{fontSize:"15px",fontWeight:"600" }}>
                I created an all-in-one Islamic web app with React & MUI that brings together<br/> prayer times, Qur’an, Azkar, Tasbeeh, and full prayer guides into one simple and powerful platform.
              </Typography>
            </CardContent>
            <CardActions sx={{ mt: 'auto', px: 2, pb: 2 }}>
              <Button 
              
                size="small"
                variant="outlined"
                color="primary"
                href="https://prayertimesashraf-halawa.netlify.app/"
                target="_blank"
                style={{margin:"15px" ,padding:"15px" ,borderRadius:"25px" , boxShadow:"3px 3px 15px yellow"}}
              
              >
                Live Demo
              </Button>
              <Button
                size="small"
                variant="outlined"
                href="https://github.com/Halawa2030/Prayrer-times"
                target="_blank"
                style={{margin:"15px" ,padding:"15px" ,borderRadius:"25px" , boxShadow:"3px 3px 15px yellow"}}
              >
                GitHub
              </Button>
            </CardActions>
          </Card>
        </Grid>


        {/* مشروع To-Do List App */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 6,
              borderRadius: 4,
              overflow: 'hidden',
            }}
          >
            <CardMedia
              component="img"
              height="180"
              image={Project2}
              alt="To-Do List App"
            />
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom align='center' color='#3fcae3'>
                To-Do List App
              </Typography>
              <Typography variant="body2" color="#a4cac9" align='center' style={{fontSize:"15px",fontWeight:"600" }}>
                A sleek To-Do List app with dark/light mode, localStorage, and profile page. Built with React and MUI.
              </Typography>
            </CardContent>
            <CardActions sx={{ mt: 'auto', px: 2, pb: 2 }}>
              <Button
                size="small"
                variant="contained"
                color="primary"
                href="https://halawatodolist2025.netlify.app/"
                target="_blank"
                style={{margin:"15px" ,padding:"15px" ,borderRadius:"25px" , boxShadow:"3px 3px 15px yellow"}}
              >
                Live Demo
              </Button>
              <Button
                size="small"
                variant="outlined"
                href="https://github.com/Halawa2030/TO-DO-LIST"
                target="_blank"
                style={{margin:"15px" ,padding:"15px" ,borderRadius:"25px" , boxShadow:"3px 3px 15px yellow"}}
              >
                GitHub
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* مشروع YouTube Downloader */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 6,
              borderRadius: 4,
              overflow: 'hidden',
            }}
          >
            <CardMedia
              component="img"
              height="180"
              image={Project3}
              alt="ecommerce-app"
            />
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom align='center' color='#3fcae3'>
                E-commerce-app
              </Typography>
              <Typography variant="body2" color="#a4cac9" align='center' style={{fontSize:"15px",fontWeight:"600" }}>
              Built a responsive E-commerce web app with React, MUI, and fake API integration.
              </Typography>
            </CardContent>
            <CardActions sx={{ mt: 'auto', px: 2, pb: 2 }}>
              <Button
                size="small"
                variant="contained"
                color="primary"
                href="https://halawaecommerce.netlify.app/"
                target="_blank"
                style={{margin:"15px" ,padding:"15px" ,borderRadius:"25px" , boxShadow:"3px 3px 15px yellow"}}
                
              >
                Live Demo
              </Button>
              <Button
                size="small"
                variant="outlined"
                href="https://github.com/Halawa2030/E-commerce"
                target="_blank"
                style={{margin:"15px" ,padding:"15px" ,borderRadius:"25px" , boxShadow:"3px 3px 15px yellow"}}
              >
                GitHub
              </Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>
    </Box>
    
  );
};

export default Projects;