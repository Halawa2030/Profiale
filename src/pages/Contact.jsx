
import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  IconButton,
  Snackbar,
  useTheme,
  Fade,
  Card,
  CardContent,
  Slide
} from '@mui/material';
import {
  GitHub,
  LinkedIn,
  WhatsApp,
  Email,
  Close
} from '@mui/icons-material';

const Contact = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setOpen(true);
    e.target.reset();
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 8 },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${theme.palette.primary.light}20, ${theme.palette.secondary.light}20)`
      }}
    >
      {/* Title */}
      <Fade in timeout={800}>
        <Typography
          variant="h3"
          fontWeight="bold"
          textAlign="center"
          mb={3}
          color="primary"
        >
          تواصل معايا
        </Typography>
      </Fade>

      {/* Subtitle */}
      <Slide direction="up" in timeout={1000}>
        <Typography
          variant="h6"
          textAlign="center"
          color="text.secondary"
          mb={5}
          maxWidth="600px"
          mx="auto"
        >
          سواء عندك فكرة مشروع، محتاج تعاون، أو حتى رسالة دعم، يسعدني أسمع منك.  
          <br /> ابعت رسالتك وهرد عليك في أقرب وقت ✨
        </Typography>
      </Slide>

      {/* Contact Form */}
      <Fade in timeout={1200}>
        <Card
          sx={{
            maxWidth: 600,
            mx: 'auto',
            borderRadius: 4,
            boxShadow: 6,
            backdropFilter: "blur(10px)"
          }}
        >
          <CardContent>
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 3
              }}
            >
              <TextField label="الاسم" variant="outlined" fullWidth required />
              <TextField label="البريد الإلكتروني" type="email" fullWidth required />
              <TextField label="رسالتك" multiline rows={5} fullWidth required />

              <Button
                type="submit"
                size="large"
                sx={{
                  background: "linear-gradient(135deg, #1976d2, #42a5f5)",
                  color: "#fff",
                  fontWeight: "bold",
                  borderRadius: 3,
                  py: 1.2,
                  transition: "0.3s",
                  '&:hover': {
                    transform: "scale(1.05)",
                    background: "linear-gradient(135deg, #1565c0, #1e88e5)"
                  }
                }}
              >
                🚀 إرسال الرسالة
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Fade>

      {/* Social Icons */}
      <Stack direction="row" spacing={3} justifyContent="center" mt={6}>
        {[
          { icon: <GitHub fontSize="large" />, link: "https://github.com/Halawa2030" },
          { icon: <LinkedIn fontSize="large" />, link: "https://www.linkedin.com/in/ashraf-halawa-3b2747345" },
          { icon: <Email fontSize="large" />, link: "mailto:ashraf.m.halawa@gmail.com" },
          { icon: <WhatsApp fontSize="large" />, link: "https://wa.me/201097717014" }
        ].map((item, i) => (
          <IconButton
            key={i}
            component="a"
            href={item.link}
            target="_blank"
            sx={{
              color: "primary.main",
              transition: "0.3s",
              '&:hover': {
                transform: "scale(1.2)",
                color: "secondary.main"
              }
            }}
          >
            {item.icon}
          </IconButton>
        ))}
      </Stack>

      {/* Snackbar */}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
        message="✅ تم إرسال الرسالة بنجاح!"
        action={
          <IconButton size="small" color="inherit" onClick={() => setOpen(false)}>
            <Close fontSize="small" />
          </IconButton>
        }
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
};

export default Contact;
