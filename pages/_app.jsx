// pages/_app.jsx
import { Fragment, useEffect, useState } from 'react';
import { useRouter } from 'next/router';

import ThemeProvider from 'theme/ThemeProvider';
import Layout from 'components/Layout';

// Global CSS imports
import 'animate.css';
import 'styles/style.css';
import 'styles/responsive.css';
import 'plugins/scrollcue/scrollCue.css';
import 'assets/scss/style.scss';

// Height of the sticky navbar (adjust if your navbar height changes)
const NAV_OFFSET = 72;

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const { pathname, asPath } = router;
  const [loading, setLoading] = useState(true);

  // Bootstrap on client only
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('bootstrap');
    }
  }, []);

  // Init/update scrollCue on route change
  useEffect(() => {
    const initScrollCue = async () => {
      try {
        const scrollCue = (await import('plugins/scrollcue')).default;
        scrollCue.init({ interval: -400, duration: 700, percentage: 0.8 });
        scrollCue.update();
      } catch (e) {
        // no-op if plugin not present
      }
    };
    initScrollCue();
  }, [pathname]);

  useEffect(() => setLoading(false), []);

  // 1) Enable smooth scroll globally
  useEffect(() => {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = prev || '';
    };
  }, []);

  // 2) Handle hash-based scrolling with offset for sticky navbar
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash?.slice(1);
    if (!hash) return;

    const el = document.getElementById(hash);
    if (!el) return;

    // Defer to ensure layout is painted (esp. after route nav)
    requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const absoluteTop = window.scrollY + rect.top - NAV_OFFSET;
      window.scrollTo({ top: absoluteTop, behavior: 'smooth' });
    });
  }, [asPath]);

  // 3) Intercept in-page hash link navigations to apply the same offset logic
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handler = (e) => {
      const anchor = e.target.closest('a[href*="#"]');
      if (!anchor) return;

      const url = new URL(anchor.href);
      if (url.pathname !== window.location.pathname) return;

      const hash = url.hash?.slice(1);
      if (!hash) return;

      const el = document.getElementById(hash);
      if (!el) return;

      e.preventDefault();
      // update URL hash without full navigation
      history.pushState(null, '', `#${hash}`);

      const rect = el.getBoundingClientRect();
      const absoluteTop = window.scrollY + rect.top - NAV_OFFSET;
      window.scrollTo({ top: absoluteTop, behavior: 'smooth' });
    };

    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return (
    <Fragment>
      <ThemeProvider>
        <Layout>
          {loading ? <div className="page-loader" /> : <Component {...pageProps} />}
        </Layout>
      </ThemeProvider>
    </Fragment>
  );
}

export default MyApp;
