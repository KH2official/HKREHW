import React from 'react';
import { Box } from '@mui/material';
import Sidebar from '../Navigation/Sidebar';
import TopBar from '../Navigation/TopBar';

export default function Layout({ children }) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      <Sidebar />
      <Box sx={{ flex: 1 }}>
        <TopBar />
        <Box sx={{ p: 3 }}>{children}</Box>
      </Box>
    </Box>
  );
}