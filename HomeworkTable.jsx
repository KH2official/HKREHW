import React from "react";
import { Table, TableHead, TableBody, TableRow, TableCell } from "@mui/material";

export default function HomeworkTable({ data }) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Title</TableCell>
          <TableCell>Subject</TableCell>
          <TableCell>Due Date</TableCell>
          <TableCell>Status</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((hw) => (
          <TableRow key={hw.id}>
            <TableCell>{hw.title}</TableCell>
            <TableCell>{hw.subject}</TableCell>
            <TableCell>{hw.dueDate}</TableCell>
            <TableCell>
              {hw.completed ? (
                <span className="text-green-600 font-semibold">Done</span>
              ) : (
                <span className="text-red-600 font-semibold">Pending</span>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}