import React from 'react';
import { Box, Container, Divider, Link, Typography } from '@mui/material';
import { colors } from '../../../styles/theme';
import { FooterProps } from './types/types';
import { footerStyles } from './styles/styles';

const Footer: React.FC<FooterProps> = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: colors.background,
        color: colors.white,
        ...footerStyles.footer,
      }}
    >
      <Container maxWidth="lg" sx={footerStyles.container}>
        <Box sx={footerStyles.gridContainer}>
          {/* Información de la empresa */}
          <Box sx={footerStyles.gridItem}>
            <Typography variant="h6" gutterBottom sx={footerStyles.title}>
              Gallagher Bassett
            </Typography>
            <Typography variant="body2" sx={footerStyles.description}>
              Award-winning claims management and risk control services.
            </Typography>
            <Typography variant="body2" sx={footerStyles.contactInfo}>
              Email: info@gallagherbassett.com
            </Typography>
            <Typography variant="body2">Phone: +1 (800) 000-0000</Typography>
          </Box>

          {/* Enlaces rápidos */}
          <Box sx={footerStyles.gridItem}>
            <Typography variant="h6" gutterBottom sx={footerStyles.title}>
              Quick Links
            </Typography>
            <Box sx={footerStyles.linksContainer}>
              <Link href="#" color="inherit" sx={footerStyles.link}>
                Solutions
              </Link>
              <Link href="#" color="inherit" sx={footerStyles.link}>
                Technology
              </Link>
              <Link href="#" color="inherit" sx={footerStyles.link}>
                Industries
              </Link>
              <Link href="#" color="inherit" sx={footerStyles.link}>
                About Us
              </Link>
            </Box>
          </Box>

          {/* Enlaces legales */}
          <Box sx={footerStyles.gridItem}>
            <Typography variant="h6" gutterBottom sx={footerStyles.title}>
              Legal
            </Typography>
            <Box sx={footerStyles.linksContainer}>
              <Link href="#" color="inherit" sx={footerStyles.link}>
                Privacy Policy
              </Link>
              <Link href="#" color="inherit" sx={footerStyles.link}>
                Terms & Conditions
              </Link>
              <Link href="#" color="inherit" sx={footerStyles.link}>
                Cookie Policy
              </Link>
            </Box>
          </Box>
        </Box>

        <Divider sx={footerStyles.divider} />

        {/* Copyright */}
        <Box sx={footerStyles.copyright}>
          <Typography variant="body2" sx={footerStyles.copyrightText}>
            © {new Date().getFullYear()} Gallagher Bassett. All rights
            reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
