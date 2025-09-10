import React from 'react';
import { Drawer, List, ListItem, ListItemText, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

const NAV_OPTIONS = {
  head_teacher: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/registers', label: 'Registers' },
    { to: '/homework', label: 'Homework' },
    { to: '/classes', label: 'Classes' },
    { to: '/students', label: 'Students' },
  ],
  reception: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/registers', label: 'Registers' },
    { to: '/classes', label: 'Classes' },
    { to: '/students', label: 'Students' },
  ],
  teacher: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/registers', label: 'Registers' },
    { to: '/homework', label: 'Homework' },
    { to: '/classes', label: 'Classes' },
  ],
  student: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/homework', label: 'Homework' },
  ],
};

const getRole = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user?.role || 'student';
};

export default function Sidebar() {
  const role = getRole();
  const location = useLocation();

  return (
    <Drawer variant="permanent" sx={{
      width: 220, flexShrink: 0,
      [`& .MuiDrawer-paper`]: { width: 220, boxSizing: 'border-box', background: '#fff' }
    }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box sx={{ p: 2, textAlign: 'center' }}>
          <img src="/logo.svg" alt="Logo" style={{ height: 40 }} />
        </Box>
        <List>
          {(NAV_OPTIONS[role] || []).map((item) => (
            <ListItem
              button
              key={item.to}
              component={Link}
              to={item.to}
              selected={location.pathname.startsWith(item.to)}
            >
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>
        <Box sx={{ flexGrow: 1 }} />
      </Box>
    </Drawer>
  );
}