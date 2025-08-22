import { SxProps, Theme } from '@mui/material';

export const keyFeaturesStyles = {
  container: {
    py: 10,
    backgroundColor: '#ffffff',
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

  featuresContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 3,
  } as SxProps<Theme>,

  featureBox: {
    flex: '1 1 280px',
  } as SxProps<Theme>,

  card: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.3s ease',
    border: '1px solid #f5f5f5',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
      borderColor: '#faa61a',
    },
  } as SxProps<Theme>,

  cardContent: {
    flexGrow: 1,
    textAlign: 'center',
    p: 3,
  } as SxProps<Theme>,

  iconContainer: {
    mb: 2,
  } as SxProps<Theme>,

  chip: {
    mb: 2,
    backgroundColor: '#f5f5f5',
    color: '#005984',
    fontWeight: 500,
  } as SxProps<Theme>,

  featureTitle: {
    fontWeight: 600,
    color: '#005984',
    mb: 1,
    fontSize: '1.1rem',
  } as SxProps<Theme>,

  featureDescription: {
    lineHeight: 1.6,
  } as SxProps<Theme>,
};
