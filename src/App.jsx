import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Public Pages
import LandingPage from './pages/LandingPage';
import QuizFlow from './pages/QuizFlow';
import MenuPage from './pages/MenuPage';
import AboutPage from './pages/AboutPage';
import FaqPage from './pages/FaqPage';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Subscribers from './pages/admin/Subscribers';
import Deliveries from './pages/admin/Deliveries';
import Billing from './pages/admin/Billing';
import AdminMenu from './pages/admin/AdminMenu';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/quiz" element={<QuizFlow />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="subscribers" element={<Subscribers />} />
            <Route path="today" element={<Deliveries />} />
            <Route path="billing" element={<Billing />} />
            <Route path="menu" element={<AdminMenu />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
