import React from 'react';
import { Box, Typography } from '@mui/material';

export default function NotFound() {
  return (
    <Box sx={{ textAlign: 'center', mt: 12 }}>
      <Typography variant="h3" color="primary" gutterBottom>
        404 Not Found
      </Typography>
      <Typography variant="h6">
        The page you are looking for does not exist.
      </Typography>
    </Box>
  );
}