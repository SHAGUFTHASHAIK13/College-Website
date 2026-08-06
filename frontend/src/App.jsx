import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Toast from './components/ui/Toast';

import Home from './pages/Home';
import About from './pages/About';
import Departments from './pages/Departments';
import Faculty from './pages/Faculty';
import Admissions from './pages/Admissions';
import Placements from './pages/Placements';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import TrackStatus from './pages/TrackStatus';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <main style={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<Home showToast={showToast} />} />
              <Route path="/about" element={<About />} />
              <Route path="/departments" element={<Departments />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/admissions" element={<Admissions showToast={showToast} />} />
              <Route path="/placements" element={<Placements />} />
              <Route path="/events" element={<Events showToast={showToast} />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact showToast={showToast} />} />
              <Route path="/track-status" element={<TrackStatus />} />
            </Routes>
          </main>
          <Footer />
          <Toast toast={toast} onClose={() => setToast(null)} />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
