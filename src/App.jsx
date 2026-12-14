import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import './PublicDesign.css';
import Course from './pages/Course';
import DigitalMarketingCourse from './pages/DigitalMarketingCourse';
import FullStackCourse from './pages/FullStackCourse';
import VideoEditingCourse from './pages/VideoEditingCourse';
import PersonalBrandingCourse from './pages/PersonalBrandingCourse';
import AppDevelopmentCourse from './pages/AppDevelopmentCourse';
import UiUxCourse from './pages/UiUxCourse';
import GraphicDesignCourse from './pages/GraphicDesignCourse';
import About from './pages/About';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';
import FloatingActions from './components/FloatingActions';
import SeoManager from './components/SeoManager';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/admin/AdminDashboard';
import Receipts from './pages/admin/Receipts';
import Accounts from './pages/admin/Accounts';
import Leads from './pages/admin/Leads';
import Students from './pages/admin/Students';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SEO_COURSE_SLUGS = new Set([
  '/digital-marketing-course-in-coimbatore',
  '/full-stack-course-in-coimbatore',
  '/video-editing-course-in-coimbatore',
  '/personal-branding-strategy-course-in-coimbatore',
  '/app-development-course-in-coimbatore',
  '/ui-ux-designer-course-in-coimbatore',
  '/graphic-design-course-in-coimbatore',
]);

const TrailingSlashEnforcer = () => {
  const location = useLocation();
  if (SEO_COURSE_SLUGS.has(location.pathname)) {
    return <Navigate to={`${location.pathname}/${location.search}${location.hash}`} replace />;
  }
  return null;
};

const FloatingActionsWrapper = () => {
  const location = useLocation();
  // Floating actions are available on public pages.
  if (location.pathname.startsWith('/admin')) return null;
  return <FloatingActions />;
};

function App() {
  return (
    <Router>
      <TrailingSlashEnforcer />
      <SeoManager />
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<div className="pdf-public pdf-home"><Home /></div>} />
        <Route path="/course" element={<div className="pdf-public pdf-catalog"><Course /></div>} />
        <Route path="/courses" element={<div className="pdf-public pdf-catalog"><Course /></div>} />
        <Route path="/digital-marketing-course-in-coimbatore/" element={<div className="pdf-public pdf-course-detail"><DigitalMarketingCourse /></div>} />
        <Route path="/course/digital-marketing" element={<Navigate to="/digital-marketing-course-in-coimbatore/" replace />} />
        <Route path="/full-stack-course-in-coimbatore/" element={<div className="pdf-public pdf-course-detail"><FullStackCourse /></div>} />
        <Route path="/course/full-stack" element={<Navigate to="/full-stack-course-in-coimbatore/" replace />} />
        <Route path="/video-editing-course-in-coimbatore/" element={<div className="pdf-public pdf-course-detail"><VideoEditingCourse /></div>} />
        <Route path="/course/video-editing" element={<Navigate to="/video-editing-course-in-coimbatore/" replace />} />
        <Route path="/personal-branding-strategy-course-in-coimbatore/" element={<div className="pdf-public pdf-course-detail"><PersonalBrandingCourse /></div>} />
        <Route path="/course/personal-branding" element={<Navigate to="/personal-branding-strategy-course-in-coimbatore/" replace />} />
        <Route path="/app-development-course-in-coimbatore/" element={<div className="pdf-public pdf-course-detail"><AppDevelopmentCourse /></div>} />
        <Route path="/course/app-development" element={<Navigate to="/app-development-course-in-coimbatore/" replace />} />
        <Route path="/ui-ux-designer-course-in-coimbatore/" element={<div className="pdf-public pdf-course-detail"><UiUxCourse /></div>} />
        <Route path="/course/ui-ux" element={<Navigate to="/ui-ux-designer-course-in-coimbatore/" replace />} />
        <Route path="/graphic-design-course-in-coimbatore/" element={<div className="pdf-public pdf-course-detail"><GraphicDesignCourse /></div>} />
        <Route path="/course/graphic-design" element={<Navigate to="/graphic-design-course-in-coimbatore/" replace />} />
        <Route path="/about" element={<div className="pdf-public pdf-about"><About /></div>} />
        <Route path="/contact" element={<div className="pdf-public pdf-contact"><Contact /></div>} />
        
        {/* Admin Login Route */}
        <Route path="/admin" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="receipts" element={<Receipts />} />
          <Route path="accounts" element={<Accounts />} />
          <Route path="leads" element={<Leads />} />
          <Route path="students" element={<Students />} />
        </Route>
      </Routes>
      <FloatingActionsWrapper />
      <ToastContainer position="bottom-right" />
    </Router>
  );
}

export default App;
