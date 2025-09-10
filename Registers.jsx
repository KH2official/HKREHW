import React from 'react';
import { Typography, Card, CardContent, Button, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

const classes = [
  { id: 1, name: "Class 1A", students: 30, teacher: "Mr. Smith" },
  { id: 2, name: "Class 2B", students: 28, teacher: "Ms. Lee" },
];

export default function Registers() {
  return (
    <div>
      <Typography variant="h4" mb={3}>Class Registers</Typography>
      {classes.map(cls => (
        <Card key={cls.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{cls.name} — {cls.teacher}</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student Name</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[...Array(cls.students)].map((_, idx) => (
                  <TableRow key={idx}>
                    <TableCell>Student {idx + 1}</TableCell>
                    <TableCell>Present</TableCell>
                    <TableCell>
                      <Button size="small" variant="outlined">Mark Absent</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}