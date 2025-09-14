import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import StudentLayout from '../../components/layout/StudentLayout';
import Dashboard from './Dashboard';
import ProfileSetup from './ProfileSetup';
import ProfileView from './ProfileView';
import Recommendations from './Recommendations';
import Applications from './Applications';
import Statistics from './Statistics';

const StudentDashboard: React.FC = () => {
  return (
    <StudentLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="profile" element={<ProfileView />} />
        <Route path="profile/setup" element={<ProfileSetup />} />
        <Route path="recommendations" element={<Recommendations />} />
        <Route path="applications" element={<Applications />} />
        <Route path="statistics" element={<Statistics />} />
      </Routes>
    </StudentLayout>
  );
};

export default StudentDashboard;
