import user_info from '../data/user_info.js';
import services from '../data/services.js';

/**
 * Title and meta description of a route. Used by the prerender script for the
 * HTML files and by RouteTracker for navigation inside the app, so the two
 * never disagree.
 * @param {string} pathname
 * @returns {{ title: string, description: string }}
 */
export function pageMeta(pathname) {
  const path = pathname.replace(/\/+$/, '');
  if (path === '') {
    return { title: user_info.site.title, description: user_info.site.description };
  }
  const [, section, slug] = path.match(/^\/(project|services)\/([^/]+)$/) || [];
  const pages = { project: user_info.projects, services };
  const page = pages[section]?.find((p) => p.slug === slug);
  if (page) return { title: page.metaTitle, description: page.metaDescription };
  return { title: `Page not found | ${user_info.main.name}`, description: '' };
}
