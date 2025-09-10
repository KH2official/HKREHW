import React from 'react';
import { Typography, Grid, Card, CardContent } from '@mui/material';

const stats = [
  { label: "Total Students", value: 482 },
  { label: "Classes", value: 23 },
  { label: "Pending Homework", value: 17 },
  { label: "Attendance Today", value: "96%" },
];

export default function Dashboard() {
  return (
    <div>
      <Typography variant="h4" mb={3}>School Dashboard</Typography>
      <Grid container spacing={3}>
        {stats.map(stat => (
          <Grid item xs={12} sm={6} md={3} key={stat.label}>
            <Card elevation={1} sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography color="primary" variant="h6">{stat.label}</Typography>
                <Typography variant="h4" fontWeight={800}>{stat.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}