import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout';
import Dashboard from './Dashboard';
import Reports from './Reports';
import SystemHealth from './SystemHealth';
import Users from './Users';

const AdminDashboard: React.FC = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="reports" element={<Reports />} />
        <Route path="users" element={<Users />} />
        <Route path="system" element={<SystemHealth />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminDashboard;
