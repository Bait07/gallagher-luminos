import { SxProps, Theme } from '@mui/material';

export const heroSectionStyles = {
  container: {
    background: (theme: Theme) =>
      `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
    color: 'white',
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    py: { xs: 8, md: 12 },
    position: 'relative',
    overflow: 'hidden',
  } as SxProps<Theme>,

  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
    backgroundImage:
      'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)',
    backgroundSize: '50px 50px',
  } as SxProps<Theme>,

  contentContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    width: '100%',
  } as SxProps<Theme>,

  contentBox: {
    flex: '1 1 500px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    minHeight: '100%',
  } as SxProps<Theme>,

  title: {
    fontWeight: 700,
    fontSize: { xs: '2.5rem', md: '3.5rem' },
    lineHeight: 1.2,
    mb: 3,
    color: '#ffffff',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(255,255,255,0.3)',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
    animation: 'glow 3s ease-in-out infinite',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    minHeight: '4.2rem',
  } as SxProps<Theme>,

  subtitle: {
    mb: 4,
    opacity: 0.95,
    lineHeight: 1.6,
    fontWeight: 400,
    color: '#ffffff',
    textShadow: '1px 1px 2px rgba(0,0,0,0.2), 0 0 10px rgba(255,255,255,0.2)',
    animation: 'glow 4s ease-in-out infinite',
    minHeight: '3rem',
  } as SxProps<Theme>,

  ctaButton: {
    backgroundColor: '#faa61a',
    color: '#333333',
    fontSize: '1.1rem',
    padding: '16px 32px',
    borderRadius: '8px',
    fontWeight: 600,
    textTransform: 'none',
    boxShadow: '0 8px 25px rgba(250, 166, 26, 0.3)',
    '&:hover': {
      backgroundColor: '#e69500',
      transform: 'translateY(-2px)',
      boxShadow: '0 12px 35px rgba(250, 166, 26, 0.4)',
    },
    transition: 'all 0.3s ease',
  } as SxProps<Theme>,

  visualBox: {
    flex: '1 1 500px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  } as SxProps<Theme>,

  previewPaper: {
    p: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    textAlign: 'center',
  } as SxProps<Theme>,

  previewBox: {
    width: '100%',
    height: 300,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px dashed rgba(255, 255, 255, 0.3)',
  } as SxProps<Theme>,

  previewTitle: {
    opacity: 0.7,
  } as SxProps<Theme>,

  previewSubtitle: {
    mt: 2,
    opacity: 0.8,
  } as SxProps<Theme>,

  typewriterCursor: {
    display: 'inline-block',
    width: '2px',
    height: '1em',
    backgroundColor: '#faa61a',
    marginLeft: '2px',
    animation: 'blink 1s infinite',
  } as SxProps<Theme>,

  titleTypewriterText: {
    fontSize: { xs: '2rem', md: '2.8rem' },
    fontWeight: 600,
    minWidth: '1px',
    display: 'inline-block',
    lineHeight: 1.2,
  } as SxProps<Theme>,
};
