/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import Auth from './pages/Auth';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProgressDetails from './pages/ProgressDetails';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import StudentDetailsAdmin from './pages/StudentDetailsAdmin';
import { useIsMobile } from './hooks/useMediaQuery';

export default function App() {
  const isMobile = useIsMobile();
  const hasOnboarded = localStorage.getItem('hasOnboarded') === 'true';

  return (
    <Router>
      <Routes>
        {/* Landing Page for Web, Onboarding for Mobile */}
        <Route 
          path="/" 
          element={isMobile && !hasOnboarded ? <Navigate to="/onboarding" /> : <LandingPage />} 
        />
        
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        
        {/* Dashboards */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/student/:id" element={<StudentDetailsAdmin />} />
        <Route path="/student/progress" element={<ProgressDetails />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/profile" element={<Profile />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
