import React from 'react';
import { Box } from '@mui/material';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../../Common/WhatsAppButton';
import ScrollToTop from '../../Common/ScrollToTop';
import { LayoutProps } from './types/types';
import { layoutStyles } from './styles/styles';

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const handleMenuClick = () => {
    console.log('Menú clickeado');
  };

  return (
    <Box sx={layoutStyles.container}>
      <ScrollToTop />
      <Header onMenuClick={handleMenuClick} />
      <Box component="main" sx={layoutStyles.main}>
        {children}
      </Box>
      <Footer />
      <WhatsAppButton />
    </Box>
  );
};

export default Layout;
