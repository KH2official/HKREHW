import React from 'react';
import { Typography, Card, CardContent, List, ListItem, ListItemText, Button } from '@mui/material';

const classes = [
  { id: 1, name: "Class 1A", teacher: "Mr. Smith", students: 30 },
  { id: 2, name: "Class 2B", teacher: "Ms. Lee", students: 28 },
];

export default function Classes() {
  return (
    <div>
      <Typography variant="h4" mb={3}>Classes</Typography>
      <List>
        {classes.map(cls => (
          <Card key={cls.id} sx={{ mb: 2 }}>
            <CardContent>
              <ListItem
                secondaryAction={
                  <Button variant="outlined" size="small">View Students</Button>
                }
              >
                <ListItemText
                  primary={cls.name}
                  secondary={`Teacher: ${cls.teacher} | Students: ${cls.students}`}
                />
              </ListItem>
            </CardContent>
          </Card>
        ))}
      </List>
    </div>
  );
}