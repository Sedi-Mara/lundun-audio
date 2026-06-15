import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Library from './pages/Library';
import NotFound from './pages/NotFound';
import AdminDashboard from './components/AdminDashboard';
import { getPageContent, initContent, initRemoteContent } from './utils/content';

const FONT_OPTIONS = [
  { name: 'Inter',              google: 'Inter:wght@300;400;500;600;700' },
  { name: 'Outfit',             google: 'Outfit:wght@300;400;500;600;700' },
  { name: 'Manrope',            google: 'Manrope:wght@300;400;500;600;700' },
  { name: 'DM Sans',            google: 'DM+Sans:wght@300;400;500;600;700' },
  { name: 'Playfair Display',   google: 'Playfair+Display:wght@400;500;600;700' },
  { name: 'Cormorant Garamond', google: 'Cormorant+Garamond:wght@300;400;500;600;700' },
];

export { FONT_OPTIONS };

function FontManager() {
  useEffect(() => {
    initContent();
    initRemoteContent();

    const applyFont = () => {
      const settings = getPageContent('settings');
      const fontName = settings?.font || 'Inter';
      const fontOption = FONT_OPTIONS.find(f => f.name === fontName) || FONT_OPTIONS[0];

      let link = document.getElementById('gfont-loader');
      if (!link) {
        link = document.createElement('link');
        link.id = 'gfont-loader';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
      }
      link.href = `https://fonts.googleapis.com/css2?family=${fontOption.google}&display=swap`;

      document.documentElement.style.setProperty('--font-sans', `'${fontName}', system-ui, sans-serif`);
      document.documentElement.style.fontFamily = `'${fontName}', system-ui, sans-serif`;
      document.body.style.setProperty('--font-sans', `'${fontName}', system-ui, sans-serif`);
      document.body.style.fontFamily = `'${fontName}', system-ui, sans-serif`;
    };

    applyFont();

    const onStorage = (e) => {
      if (e.key && e.key.startsWith('lundun_audio')) applyFont();
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('lundun_font_changed', applyFont);

    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('lundun_font_changed', applyFont);
    };
  }, []);

  return null;
}

// react-router preserves scroll position across navigations; reset to the top
// whenever the path changes so each page starts at the top.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MainLayout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen bg-bg-dark text-white">
      {!isAdmin && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/library" element={<Library />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <FontManager />
        <ScrollToTop />
        <MainLayout />
      </Router>
    </HelmetProvider>
  );
}

export default App;
