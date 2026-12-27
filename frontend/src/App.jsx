import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Loading from '@shared/components/Loading';

// Separate chunks keep the admin UI, auth state and styles out of public page loads.
const WebsiteRoutes = lazy(() => import('@website/WebsiteRoutes'));
const LoginRoute = lazy(() => import('@admin/pages/auth/LoginRoute'));
const AdminRoutes = lazy(() => import('@admin/AdminRoutes'));

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/admin/login" element={<LoginRoute />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="*" element={<WebsiteRoutes />} />
      </Routes>
    </Suspense>
  );
}
