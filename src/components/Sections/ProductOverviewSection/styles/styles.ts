import { SxProps, Theme } from '@mui/material';

export const productOverviewStyles = {
  container: {
    py: 3,
    backgroundColor: '#f5f5f5',
  } as SxProps<Theme>,

  title: {
    fontWeight: 700,
    mb: 2,
    color: '#005984',
  } as SxProps<Theme>,

  subtitle: {
    mb: 6,
    color: '#666666',
    maxWidth: 800,
    mx: 'auto',
    lineHeight: 1.6,
  } as SxProps<Theme>,

  benefitsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 4,
  } as SxProps<Theme>,

  benefitBox: {
    flex: '1 1 350px',
  } as SxProps<Theme>,

  card: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
    },
  } as SxProps<Theme>,

  cardContent: {
    flexGrow: 1,
    textAlign: 'center',
    p: 4,
  } as SxProps<Theme>,

  iconContainer: {
    mb: 3,
  } as SxProps<Theme>,

  benefitTitle: {
    fontWeight: 600,
    color: '#005984',
    mb: 2,
  } as SxProps<Theme>,

  benefitDescription: {
    lineHeight: 1.7,
  } as SxProps<Theme>,
};
