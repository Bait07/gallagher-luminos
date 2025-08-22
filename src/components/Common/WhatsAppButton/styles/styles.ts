import { SxProps, Theme } from '@mui/material';

export const whatsAppButtonStyles = {
  container: {
    position: 'fixed',
    bottom: 40,
    right: 40,
    zIndex: 1000,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#25D366',
    color: '#000000',
    borderRadius: '50px',
    padding: '16px',
    minWidth: '60px',
    minHeight: '60px',
    boxShadow: '0 6px 25px rgba(37, 211, 102, 0.4)',
    transition: 'all 0.3s ease',
    animation: 'pulse 2s infinite',
    '&:hover': {
      transition: 'all 1s ease',
      transform: 'scale(1.05)',
      boxShadow: '0 8px 30px rgba(37, 211, 102, 0.5)',
      paddingRight: '20px',
      '& .whatsapp-text': {
        opacity: 1,
        width: 'auto',
        marginRight: '12px',
        visibility: 'visible',
      },
    },
  } as SxProps<Theme>,

  icon: {
    fontSize: 32,
    color: '#ffffff',
    flexShrink: 0,
  } as SxProps<Theme>,

  text: {
    opacity: 0,
    width: 0,
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    fontSize: '16px',
    fontWeight: 600,
    color: '#ffffff',
    transition: 'all 0.3s ease',
    marginRight: 0,
    visibility: 'hidden',
  } as SxProps<Theme>,
};
