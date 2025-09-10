import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#0061A8' },
    secondary: { main: '#00B0F0' },
    background: { default: '#F4F6F8' },
    text: { primary: '#1A202C' },
  },
  typography: {
    fontFamily: 'Inter, Roboto, Arial, sans-serif',
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
});

export default theme;