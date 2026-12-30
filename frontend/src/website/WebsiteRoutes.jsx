import { Link, Route, Routes } from 'react-router-dom';
import PageHero from './components/PageHero';
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/home/HomePage';
import AboutPage from './pages/about/AboutPage';
import ServicesPage from './pages/services/ServicesPage';
import ServiceDetailPage from './pages/services/ServiceDetailPage';
import ProjectsPage from './pages/projects/ProjectsPage';
import ProjectDetailPage from './pages/projects/ProjectDetailPage';
import TeamPage from './pages/team/TeamPage';
import CareersPage from './pages/careers/CareersPage';
import BlogPage from './pages/blog/BlogPage';
import BlogDetailPage from './pages/blog/BlogDetailPage';
import ContactPage from './pages/contact/ContactPage';
import QuotePage from './pages/quote/QuotePage';
import TechnologySecurityPage from './pages/technology/TechnologySecurityPage';
import LegalPage from './pages/legal/LegalPage';
import './styles/index.css';

export default function WebsiteRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogDetailPage />} />
        <Route path="privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="terms-and-conditions" element={<LegalPage type="terms" />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="request-quote" element={<QuotePage />} />
        <Route path="technology-security" element={<TechnologySecurityPage />} />
        <Route
          path="*"
          element={
            <PageHero
              eyebrow="404"
              title="Page not found."
              text="The page you requested is unavailable."
              artwork="boita"
            >
              <Link className="button" to="/">
                Return home
              </Link>
            </PageHero>
          }
        />
      </Route>
    </Routes>
  );
}
