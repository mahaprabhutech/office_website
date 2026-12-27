import { Navigate, Route, Routes } from 'react-router-dom';
import NotFoundPage from '@shared/components/NotFoundPage';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';
import AdminLoginPage from './pages/auth/AdminLoginPage';
import AdminDashboardPage from './pages/dashboard/AdminDashboardPage';
import AdminContentPage from './pages/content/AdminContentPage';
import AdminEnquiriesPage from './pages/enquiries/AdminEnquiriesPage';
import AdminQuotationsPage from './pages/quotations/AdminQuotationsPage';
import AdminJobApplicationsPage from './pages/job-applications/AdminJobApplicationsPage';
import AdminUsersPage from './pages/users/AdminUsersPage';
import AdminSettingsPage from './pages/settings/AdminSettingsPage';
import ReachPage from './pages/reach/ReachPage';
import './styles/index.css';

export default function AdminRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<AdminLoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="services" element={<AdminContentPage type="services" title="Services" />} />
            <Route path="projects" element={<AdminContentPage type="projects" title="Projects" />} />
            <Route path="team" element={<AdminContentPage type="team-members" title="Team Members" />} />
            <Route path="jobs" element={<AdminContentPage type="jobs" title="Careers" />} />
            <Route path="blog" element={<AdminContentPage type="blog-posts" title="Blog & News" />} />
            <Route
              path="testimonials"
              element={<AdminContentPage type="testimonials" title="Testimonials" />}
            />
            <Route path="enquiries" element={<AdminEnquiriesPage />} />
            <Route path="quotations" element={<AdminQuotationsPage />} />
            <Route path="job-applications" element={<AdminJobApplicationsPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="settings" element={<AdminSettingsPage key="general" />} />
            <Route path="homepage" element={<AdminSettingsPage key="homepage" homepage />} />
            <Route path="reach" element={<ReachPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}
