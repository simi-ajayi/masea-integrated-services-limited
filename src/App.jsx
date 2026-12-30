import { useEffect } from 'react';
import { BrowserRouter as Router, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ServicePage from './pages/ServicePage';
import Contact from './pages/Contact';
import { services } from './data/services';

const siteName = 'MASEA Integrated Services Limited';
const titles = {
  '/about': 'About us',
  '/contact': 'Contact us',
  ...Object.fromEntries(services.map((service) => [service.path, service.name])),
};

function Pages() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[pathname] ? `${titles[pathname]} | ${siteName}` : `${siteName} | IT Services`;
  }, [pathname]);

  return (
    <main key={pathname} className="page flex-1">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {services.map((service) => (
          <Route key={service.path} path={service.path} element={<ServicePage service={service} />} />
        ))}
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col">
        <Header />
        <Pages />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
