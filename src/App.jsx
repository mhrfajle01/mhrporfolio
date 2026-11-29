import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';
import ProtectedRoute from './components/ProtectedRoute';

import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';

import Home from './features/Home/Home';
import About from './features/About/About';
import Skills from './features/Skills/Skills';
import Experience from './features/Experience/Experience';
import Education from './features/Education/Education';
import Projects from './features/Projects/Projects';
import ProjectDetails from './features/Projects/ProjectDetails';
import Services from './features/Services/Services';
import Testimonials from './features/Testimonials/Testimonials';
import Blog from './features/Blog/Blog';
import BlogDetails from './features/Blog/BlogDetails';
import Contact from './features/Contact/Contact';

import AdminLogin from './features/Admin/AdminLogin';
import AdminDashboard from './features/Admin/AdminDashboard';
import AdminProfile from './features/Admin/AdminProfile';
import AdminSettings from './features/Admin/AdminSettings';
import AdminMessages from './features/Admin/AdminMessages';
import AdminCrudManager from './features/Admin/AdminCrudManager';
import { ADMIN_CONFIGS } from './features/Admin/adminConfigs';

export default function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Portfolio Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/education" element={<Education />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogDetails />} />
              <Route path="/contact" element={<Contact />} />
            </Route>

            {/* Admin Auth */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Protected Admin CMS Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="profile" element={<AdminProfile />} />
              <Route path="projects" element={<AdminCrudManager {...ADMIN_CONFIGS.projects} />} />
              <Route path="skills" element={<AdminCrudManager {...ADMIN_CONFIGS.skills} />} />
              <Route path="experience" element={<AdminCrudManager {...ADMIN_CONFIGS.experience} />} />
              <Route path="education" element={<AdminCrudManager {...ADMIN_CONFIGS.education} />} />
              <Route path="services" element={<AdminCrudManager {...ADMIN_CONFIGS.services} />} />
              <Route path="testimonials" element={<AdminCrudManager {...ADMIN_CONFIGS.testimonials} />} />
              <Route path="blog" element={<AdminCrudManager {...ADMIN_CONFIGS.blog} />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </PortfolioProvider>
    </AuthProvider>
  );
}
