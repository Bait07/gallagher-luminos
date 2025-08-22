import { SxProps, Theme } from '@mui/material';

export const layoutStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  } as SxProps<Theme>,

  main: {
    flexGrow: 1,
  } as SxProps<Theme>,
};
