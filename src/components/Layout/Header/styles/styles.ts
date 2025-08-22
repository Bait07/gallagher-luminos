import { SxProps, Theme } from '@mui/material';

export const headerStyles = {
  appBar: {
    width: '100%',
  } as SxProps<Theme>,

  container: {
    px: { xs: 2, md: 4 },
  } as SxProps<Theme>,

  menuIcon: {
    mr: 2,
  } as SxProps<Theme>,

  logoContainer: {
    flexGrow: 1,
    display: 'flex',
    alignItems: 'center',
  } as SxProps<Theme>,

  titleContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    mr: 1,
  } as SxProps<Theme>,

  title: {
    fontWeight: 600,
  } as SxProps<Theme>,

  underline: {
    width: '100%',
    height: 2,
    backgroundColor: '#faa61a',
    borderRadius: 1,
  } as SxProps<Theme>,

  createdByText: {
    color: 'rgba(255, 255, 255, 0.8)',
    mr: 1,
    fontSize: '0.7rem',
  } as SxProps<Theme>,

  logo: {
    height: 40,
    width: 'auto',
  } as SxProps<Theme>,

  navigationButtons: {
    display: 'flex',
    gap: 1,
  } as SxProps<Theme>,

  bookDemoButton: {
    backgroundColor: '#faa61a',
    color: '#333333',
    '&:hover': {
      backgroundColor: '#e69500',
    },
  } as SxProps<Theme>,
};
