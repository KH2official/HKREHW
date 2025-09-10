import React from 'react';
import { Typography, Button, Table, TableHead, TableRow, TableCell, TableBody, Card, CardContent, Box } from '@mui/material';

const homeworkData = [
  { id: 1, title: "Fractions Practice", subject: "Maths", due: "2025-09-15", status: "Pending" },
  { id: 2, title: "Times Tables", subject: "Maths", due: "2025-09-12", status: "Done" },
];

export default function Homework() {
  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Homework</Typography>
        <Button variant="contained">Set Homework</Button>
      </Box>
      <Card>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {homeworkData.map(hw => (
                <TableRow key={hw.id}>
                  <TableCell>{hw.title}</TableCell>
                  <TableCell>{hw.subject}</TableCell>
                  <TableCell>{hw.due}</TableCell>
                  <TableCell>
                    <span style={{ color: hw.status === "Done" ? "green" : "red", fontWeight: 600 }}>
                      {hw.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    {hw.status !== "Done" && <Button size="small" variant="outlined">Submit</Button>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
}