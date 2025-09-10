import React from 'react';
import { Typography, Card, CardContent, List, ListItem, ListItemText, Button } from '@mui/material';

const students = [
  { id: 1, name: "Alice Smith", class: "Class 1A" },
  { id: 2, name: "Bob Lee", class: "Class 2B" },
];

export default function Students() {
  return (
    <div>
      <Typography variant="h4" mb={3}>Students</Typography>
      <List>
        {students.map(student => (
          <Card key={student.id} sx={{ mb: 2 }}>
            <CardContent>
              <ListItem
                secondaryAction={
                  <Button variant="contained" size="small" color="secondary">View Profile</Button>
                }
              >
                <ListItemText
                  primary={student.name}
                  secondary={`Class: ${student.class}`}
                />
              </ListItem>
            </CardContent>
          </Card>
        ))}
      </List>
    </div>
  );
}