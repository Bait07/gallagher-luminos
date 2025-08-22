import React, { useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Close as CloseIcon, Menu as MenuIcon } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import { colors } from '../../../styles/theme';
import { HeaderProps } from './types/types';
import { headerStyles } from './styles/styles';

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleBookDemo = () => {
    setMobileOpen(false); // Close mobile menu
    // Scroll to demo form if on home page
    if (location.pathname === '/') {
      const demoForm = document.querySelector('[data-form="book-demo"]');
      if (demoForm) {
        demoForm.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Navigate to home and then scroll
      navigate('/');
      setTimeout(() => {
        const demoForm = document.querySelector('[data-form="book-demo"]');
        if (demoForm) {
          demoForm.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleMobileMenuToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavigation = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <AppBar position="sticky" elevation={0} sx={headerStyles.appBar}>
      <Container maxWidth={false} sx={headerStyles.container}>
        <Toolbar>
          {/* Menu icon - only visible on mobile */}
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="menu"
              onClick={handleMobileMenuToggle}
              sx={headerStyles.menuIcon}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Logo and "created by" text */}
          <Box
            sx={{
              ...headerStyles.logoContainer,
              cursor: 'pointer',
              '&:hover': {
                opacity: 0.8,
              },
            }}
            onClick={() => navigate('/')}
          >
            <Box sx={headerStyles.titleContainer}>
              <Typography
                variant="h6"
                sx={{
                  color: colors.white,
                  ...headerStyles.title,
                }}
              >
                Luminos RMIS
              </Typography>
              <Box sx={headerStyles.underline} />
            </Box>
            <Box
              component="img"
              src={process.env.PUBLIC_URL + '/icons/gb_logo.png'}
              alt="Gallagher Bassett"
              sx={headerStyles.logo}
            />
          </Box>

          {/* Navigation buttons - hidden on mobile */}
          {!isMobile && (
            <Box sx={headerStyles.navigationButtons}>
              <Button
                color="inherit"
                onClick={() => navigate('/')}
                sx={{
                  color: location.pathname === '/' ? '#faa61a' : 'inherit',
                  fontWeight: location.pathname === '/' ? 600 : 400,
                }}
              >
                Home
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate('/services')}
                sx={{
                  color:
                    location.pathname === '/services' ? '#faa61a' : 'inherit',
                  fontWeight: location.pathname === '/services' ? 600 : 400,
                }}
              >
                Services
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate('/case-study')}
                sx={{
                  color:
                    location.pathname === '/case-study' ? '#faa61a' : 'inherit',
                  fontWeight: location.pathname === '/case-study' ? 600 : 400,
                }}
              >
                Case Study
              </Button>
              <Button
                color="inherit"
                onClick={() => navigate('/smart-benchmarking')}
                sx={{
                  color:
                    location.pathname === '/smart-benchmarking'
                      ? '#faa61a'
                      : 'inherit',
                  fontWeight:
                    location.pathname === '/smart-benchmarking' ? 600 : 400,
                }}
              >
                SMART Benchmarking
              </Button>
            </Box>
          )}
        </Toolbar>
      </Container>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleMobileMenuToggle}
        sx={{
          '& .MuiDrawer-paper': {
            width: 280,
            backgroundColor: '#005984',
            color: '#ffffff',
          },
        }}
      >
        <Box
          sx={{
            p: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="h6" sx={{ color: '#ffffff', fontWeight: 600 }}>
            Menu
          </Typography>
          <IconButton
            onClick={handleMobileMenuToggle}
            sx={{ color: '#ffffff' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />

        <List sx={{ pt: 1 }}>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => handleNavigation('/')}
              sx={{
                backgroundColor:
                  location.pathname === '/'
                    ? 'rgba(250, 166, 26, 0.2)'
                    : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(250, 166, 26, 0.1)',
                },
              }}
            >
              <ListItemText
                primary="Home"
                sx={{
                  '& .MuiListItemText-primary': {
                    color: location.pathname === '/' ? '#faa61a' : '#ffffff',
                    fontWeight: location.pathname === '/' ? 600 : 400,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => handleNavigation('/services')}
              sx={{
                backgroundColor:
                  location.pathname === '/services'
                    ? 'rgba(250, 166, 26, 0.2)'
                    : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(250, 166, 26, 0.1)',
                },
              }}
            >
              <ListItemText
                primary="Services"
                sx={{
                  '& .MuiListItemText-primary': {
                    color:
                      location.pathname === '/services' ? '#faa61a' : '#ffffff',
                    fontWeight: location.pathname === '/services' ? 600 : 400,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => handleNavigation('/case-study')}
              sx={{
                backgroundColor:
                  location.pathname === '/case-study'
                    ? 'rgba(250, 166, 26, 0.2)'
                    : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(250, 166, 26, 0.1)',
                },
              }}
            >
              <ListItemText
                primary="Case Study"
                sx={{
                  '& .MuiListItemText-primary': {
                    color:
                      location.pathname === '/case-study'
                        ? '#faa61a'
                        : '#ffffff',
                    fontWeight: location.pathname === '/case-study' ? 600 : 400,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => handleNavigation('/smart-benchmarking')}
              sx={{
                backgroundColor:
                  location.pathname === '/smart-benchmarking'
                    ? 'rgba(250, 166, 26, 0.2)'
                    : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(250, 166, 26, 0.1)',
                },
              }}
            >
              <ListItemText
                primary="SMART Benchmarking"
                sx={{
                  '& .MuiListItemText-primary': {
                    color:
                      location.pathname === '/smart-benchmarking'
                        ? '#faa61a'
                        : '#ffffff',
                    fontWeight:
                      location.pathname === '/smart-benchmarking' ? 600 : 400,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        </List>

        <Divider sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />

        <Box sx={{ p: 2, mt: 'auto' }}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleBookDemo}
            sx={{
              backgroundColor: '#faa61a',
              color: '#ffffff',
              fontWeight: 600,
              py: 1.5,
              '&:hover': {
                backgroundColor: '#e69500',
              },
            }}
          >
            Book a Demo
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Header;
