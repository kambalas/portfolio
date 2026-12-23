import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route } from 'react-router-dom';
import { AppContext } from './context.js';
import Homepage from './pages/Homepage.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import ServicePage from './pages/ServicePage.jsx';
import NotFound from './pages/404.jsx';
import user_info from './data/user_info.js';
import services from './data/services.js';
import { pageMeta } from './lib/pageMeta.js';

// Every URL that gets its own prerendered HTML file at build time.
export const routes = [
  '/',
  ...services.map((s) => `/services/${s.slug}/`),
  ...user_info.projects.map((p) => `/project/${p.slug}/`),
];

export { user_info, services, pageMeta };

/**
 * Render one route to static HTML so crawlers and AI assistants read real
 * content instead of an empty <div id="root">.
 * @param {string} url
 * @returns {string}
 */
export function render(url) {
  return renderToString(
    <AppContext.Provider value={{ theme: 'dark', switchTheme: () => {} }}>
      <StaticRouter location={url}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/project/:slug" element={<ProjectDetails />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </StaticRouter>
    </AppContext.Provider>
  );
}
