import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

// Simulated Auth/Role (replace with real auth logic)
const getUser = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user;
};

const allowedRoutes = {
  head_teacher: ['dashboard', 'registers', 'homework', 'classes', 'students'],
  reception: ['dashboard', 'registers', 'classes', 'students'],
  teacher: ['dashboard', 'registers', 'homework', 'classes'],
  student: ['dashboard', 'homework'],
};

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const user = getUser();

  if (!user) return <Navigate to="/login" replace />;

  // Route protection based on role
  const path = location.pathname.split('/')[1];
  const allowed = allowedRoutes[user.role] || [];
  if (!allowed.includes(path) && path !== '') {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}