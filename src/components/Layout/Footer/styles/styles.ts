import { SxProps, Theme } from '@mui/material';

export const footerStyles = {
  footer: {
    py: 6,
    mt: 'auto',
  } as SxProps<Theme>,

  container: {
    // No styles needed for container
  } as SxProps<Theme>,

  gridContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 4,
  } as SxProps<Theme>,

  gridItem: {
    flex: '1 1 300px',
  } as SxProps<Theme>,

  title: {
    // No additional styles needed
  } as SxProps<Theme>,

  description: {
    mb: 2,
  } as SxProps<Theme>,

  contactInfo: {
    mb: 1,
  } as SxProps<Theme>,

  linksContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
  } as SxProps<Theme>,

  link: {
    textDecoration: 'none',
  } as SxProps<Theme>,

  divider: {
    my: 3,
    borderColor: 'rgba(255,255,255,0.2)',
  } as SxProps<Theme>,

  copyright: {
    textAlign: 'center',
  } as SxProps<Theme>,

  copyrightText: {
    color: 'rgba(255,255,255,0.7)',
  } as SxProps<Theme>,
};
