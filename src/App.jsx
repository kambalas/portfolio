import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import ProjectDetails from './pages/ProjectDetails';
import ServicePage from './pages/ServicePage';
import NotFound from './pages/404';
import { useEffect, useState } from 'react';
import { AppContext } from './context.js';
import { initAnalytics, setUserProperties, trackThemeToggle } from './lib/analytics';
import { useWebVitals } from './hooks/useWebVitals';
import RouteTracker from './components/RouteTracker';

// Initialize GA4 + Clarity once, deferred to idle time so analytics never
// competes with first paint / interactivity.
const scheduleIdle =
  typeof window.requestIdleCallback === 'function'
    ? (cb) => window.requestIdleCallback(cb)
    : (cb) => setTimeout(cb, 1500);
scheduleIdle(() => initAnalytics());

export { AppContext };

function App() {
  const savedTheme = localStorage.getItem('theme');
  const [theme, setTheme] = useState(savedTheme || 'dark');

  // Core Web Vitals from real visitors, reported when the page is hidden.
  useWebVitals();

  // Theme is a user-scoped property, so every event from this visitor can be
  // segmented by it (register it under Admin → Custom definitions).
  useEffect(() => {
    setUserProperties({ preferred_theme: theme });
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');

    // Keep the browser chrome color in sync with the active palette
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#292420' : '#f0efeb');
    }

    localStorage.setItem('theme', theme);
  }, [theme]);

  const switchTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    trackThemeToggle(next);
    setTheme(next);
  };

  return (
    <AppContext.Provider value={{ theme, switchTheme }}>
      <BrowserRouter>
        {/* Fires a GA4 page_view on every route change, including UTM params */}
        <RouteTracker />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/project/:slug" element={<ProjectDetails />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AppContext.Provider>
  );
}

export default App;
