import React, { useState } from 'react';
import { Box, Button, Typography, TextField, Paper, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ROLES = [
  { label: 'Head Teacher / Principal', value: 'head_teacher' },
  { label: 'Reception', value: 'reception' },
  { label: 'Teacher', value: 'teacher' },
  { label: 'Student / Pupil', value: 'student' },
];

export default function Login() {
  const [form, setForm] = useState({ name: '', role: '', school: '', code: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save to "auth" (replace with real API)
    localStorage.setItem('user', JSON.stringify(form));
    navigate('/dashboard');
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#F4F6F8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper elevation={3} sx={{ p: 4, width: 380, borderRadius: 3 }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <img src="/logo.svg" alt="Logo" style={{ height: 48, marginBottom: 8 }} />
          <Typography variant="h5" fontWeight={700}>Sign in to School Portal</Typography>
        </Box>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            name="name"
            fullWidth
            required
            margin="normal"
            value={form.name}
            onChange={handleChange}
          />
          <TextField
            label="School"
            name="school"
            fullWidth
            required
            margin="normal"
            value={form.school}
            onChange={handleChange}
          />
          <TextField
            label="Role"
            name="role"
            fullWidth
            required
            select
            margin="normal"
            value={form.role}
            onChange={handleChange}
          >
            {ROLES.map(r => <MenuItem key={r.value} value={r.value}>{r.label}</MenuItem>)}
          </TextField>
          {form.role === 'student' && (
            <TextField
              label="Student Code"
              name="code"
              fullWidth
              required
              margin="normal"
              value={form.code}
              onChange={handleChange}
              helperText="Enter the code provided by your teacher."
            />
          )}
          <Button variant="contained" fullWidth sx={{ mt: 2 }} size="large" type="submit">
            Sign In
          </Button>
        </form>
      </Paper>
    </Box>
  );
}