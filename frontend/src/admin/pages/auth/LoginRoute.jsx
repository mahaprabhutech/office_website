import { AuthProvider } from '../../auth/AuthContext';
import AdminLoginPage from './AdminLoginPage';

// Direct sign-in visits do not need the website or dashboard bundles.
export default function LoginRoute() {
  return (
    <AuthProvider>
      <AdminLoginPage />
    </AuthProvider>
  );
}
