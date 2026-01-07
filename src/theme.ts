// theme.ts or theme/index.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    fontFamily: 'Graphik, sans-serif',
  },
  palette: {
    primary: {
      main: '#3F41D1',
    },
    secondary: {
      main: '#dc004e', // Pink color (secondary)
    },
    background: {
      default: '#f4f6f8', // Light background color
    },
    text: {
      primary: '#333', // Primary text color
      secondary: '#555', // Secondary text color
    },
  },
});

export default theme;
