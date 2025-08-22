import { createTheme } from '@mui/material/styles';

// Colores corporativos de Gallagher Bassett
const colors = {
  // Fondo principal
  background: '#003145',
  // Títulos
  titles: '#005984',
  // Botones
  buttons: '#faa61a',
  // Colores adicionales para completar la paleta
  white: '#ffffff',
  lightGray: '#f5f5f5',
  darkGray: '#333333',
  textPrimary: '#333333',
  textSecondary: '#666666',
};

// Fuente corporativa
const fontFamily = 'Verdana, Arial, Helvetica, Sans-Serif';

// Crear tema personalizado de Material UI
export const theme = createTheme({
  palette: {
    primary: {
      main: colors.titles, // #005984 para elementos principales
      light: '#0077b3',
      dark: '#003d5a',
      contrastText: colors.white,
    },
    secondary: {
      main: colors.buttons, // #faa61a para botones y acentos
      light: '#ffb84d',
      dark: '#e69500',
      contrastText: colors.darkGray,
    },
    background: {
      default: colors.white,
      paper: colors.white,
    },
    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
    },
  },
  typography: {
    fontFamily: fontFamily,
    h1: {
      fontFamily: fontFamily,
      fontWeight: 700,
      color: colors.titles,
    },
    h2: {
      fontFamily: fontFamily,
      fontWeight: 600,
      color: colors.titles,
    },
    h3: {
      fontFamily: fontFamily,
      fontWeight: 600,
      color: colors.titles,
    },
    h4: {
      fontFamily: fontFamily,
      fontWeight: 500,
      color: colors.titles,
    },
    h5: {
      fontFamily: fontFamily,
      fontWeight: 500,
      color: colors.titles,
    },
    h6: {
      fontFamily: fontFamily,
      fontWeight: 500,
      color: colors.titles,
    },
    body1: {
      fontFamily: fontFamily,
      color: colors.textPrimary,
    },
    body2: {
      fontFamily: fontFamily,
      color: colors.textSecondary,
    },
    button: {
      fontFamily: fontFamily,
      fontWeight: 500,
      textTransform: 'none', // Evitar que Material UI transforme el texto
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: fontFamily,
          fontWeight: 500,
          borderRadius: 8,
          textTransform: 'none',
          padding: '12px 24px',
          '&.MuiButton-contained': {
            backgroundColor: colors.buttons,
            color: colors.darkGray,
            '&:hover': {
              backgroundColor: '#e69500',
            },
          },
          '&.MuiButton-outlined': {
            borderColor: colors.titles,
            color: colors.titles,
            '&:hover': {
              backgroundColor: colors.titles,
              color: colors.white,
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.background,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          fontFamily: fontFamily,
        },
      },
    },
  },
});

// Exportar colores para uso directo en componentes
export { colors, fontFamily };
