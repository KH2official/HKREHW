import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton, Avatar } from '@mui/material';

const getUser = () => JSON.parse(localStorage.getItem('user')) || {};

export default function TopBar() {
  const user = getUser();
  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Typography variant="h6" color="primary" sx={{ flexGrow: 1 }}>
          {user.school || "School Name"}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography variant="body1" sx={{ mr: 2 }}>
            {user?.name || 'User'}
          </Typography>
          <Avatar>{user?.name?.[0] || 'U'}</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}