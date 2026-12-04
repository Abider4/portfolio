import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import api from './api/client.js';
import useReveal from './hooks/useReveal.js';
import { DEFAULT_PROFILE } from './data/profile.js';

import Navigation from './components/Navigation.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  useReveal();
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const location = useLocation();

  // Scroll to top on route change, or to a hash if present.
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

  useEffect(() => {
    api
      .getProfile()
      .then((p) => {
        if (p && p.id !== null) {
          setProfile({ ...DEFAULT_PROFILE, ...p, id: p.id });
        }
      })
      .catch(() => {
        /* Database unreachable — the real default identity above is shown. */
      });
  }, []);

  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="app-shell">
      {!isAdmin && <Navigation profile={profile} />}
      <div className="content">
        <Routes>
          <Route path="/" element={<Home profile={profile} />} />
          <Route path="/project/:slug" element={<ProjectDetails />} />
          <Route path="/admin" element={<Admin profile={profile} setProfile={setProfile} />} />
          <Route path="*" element={<Home profile={profile} />} />
        </Routes>
        {!isAdmin && <Footer />}
      </div>
    </div>
  );
}
