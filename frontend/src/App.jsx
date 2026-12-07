import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import useReveal from './hooks/useReveal.js';
import { DEFAULT_PROFILE } from './data/profile.js';

import Navigation from './components/Navigation.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';

export default function App() {
  useReveal();
  const location = useLocation();

  // Scroll to top on route change, or to a named hash section.
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="app-shell">
      <Navigation profile={DEFAULT_PROFILE} />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home profile={DEFAULT_PROFILE} />} />
          <Route path="/project/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<Home profile={DEFAULT_PROFILE} />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}
