import { useContext } from 'react';
import { AppContext } from '../context.js';
import Nav from './sections/Nav.jsx';
import Footer from './sections/Footer.jsx';

// Shared frame for every page except the homepage: site nav, footer and a
// skip link, so no page is a dead end for visitors or crawlers.
function PageLayout({ children }) {
  const { switchTheme } = useContext(AppContext);
  return (
    <div className="bg-paper text-ink min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:top-2 focus:left-2
          focus:rounded-full focus:bg-clay focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-clayink"
      >
        Skip to content
      </a>
      <Nav switchTheme={switchTheme} base="/" />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}

export default PageLayout;
