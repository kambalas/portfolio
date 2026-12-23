import { useEffect } from 'react';
import { track } from '../lib/analytics';

function NotFound() {
  // A broken link is a lost visitor. `referrer` tells you whether it came
  // from your own site (a bad internal link) or from outside.
  useEffect(() => {
    track('page_not_found', {
      missing_path: window.location.pathname,
      referrer: document.referrer || 'direct',
    });
  }, []);

  return (
    <main className="bg-paper text-ink min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <span className="eyebrow">404</span>
      <h1 className="mt-3.5 font-serif text-[38px] sm:text-[50px] font-normal leading-tight text-ink">
        This page does not exist.
      </h1>
      <p className="mt-4 max-w-[460px] text-[17px] leading-[1.6] text-muted">
        The link may be old or mistyped. The projects and contact details are on the homepage.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
        <a
          href="/"
          onClick={() => track('not_found_recovery_click', {})}
          className="rounded-full bg-clay px-7 py-3.5 text-[15px] font-semibold text-clayink hover:bg-clay-hover transition-colors duration-300"
        >
          Go to the homepage
        </a>
        <a
          href="/#projects"
          onClick={() => track('not_found_recovery_click', {})}
          className="text-[15px] font-semibold text-ink border-b-2 border-clay pb-0.5 hover:text-clay transition-colors duration-300"
        >
          See selected work
        </a>
      </div>
    </main>
  );
}

export default NotFound;
