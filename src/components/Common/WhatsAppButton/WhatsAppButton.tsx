import React from 'react';
import { Box, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { whatsAppButtonStyles } from './styles/styles';

const WhatsAppButton: React.FC = () => {
  const handleWhatsAppClick = () => {
    // Número de WhatsApp de Gallagher Bassett (puedes cambiarlo)
    const phoneNumber = '+1234567890';
    const message =
      'Hi! I would like to learn more about Luminos RMIS platform.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Box onClick={handleWhatsAppClick} sx={whatsAppButtonStyles.container}>
      <Typography className="whatsapp-text" sx={whatsAppButtonStyles.text}>
        Connect with us
      </Typography>
      <WhatsAppIcon sx={whatsAppButtonStyles.icon} />
    </Box>
  );
};

export default WhatsAppButton;
