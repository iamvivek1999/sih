import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import IndustryLayout from '../../components/layout/IndustryLayout';
import Dashboard from './Dashboard';
import ProfileSetup from './ProfileSetup';
import ProfileView from './ProfileView';
import CreateInternship from './CreateInternship';
import InternshipsList from './InternshipsList';
import Candidates from './Candidates';
import Applications from './Applications';
import Statistics from './Statistics';

const IndustryDashboard: React.FC = () => {
  return (
    <IndustryLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="profile" element={<ProfileView />} />
        <Route path="profile/setup" element={<ProfileSetup />} />
        <Route path="internships" element={<InternshipsList />} />
        <Route path="internships/create" element={<CreateInternship />} />
        <Route path="internships/:id/candidates" element={<Candidates />} />
        <Route path="applications" element={<Applications />} />
        <Route path="statistics" element={<Statistics />} />
      </Routes>
    </IndustryLayout>
  );
};

export default IndustryDashboard;
