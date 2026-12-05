import { Suspense, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { CommandPalette } from './CommandPalette';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function PageFallback() {
  return (
    <div className="container py-10" aria-busy="true" aria-live="polite">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" />
      <div className="mt-4 h-4 w-80 max-w-full animate-pulse rounded bg-muted" />
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" className="flex-1 pb-8 lg:pb-10">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="mb-16 border-t py-5 text-xs text-muted-foreground lg:mb-0">
        <div className="container flex flex-wrap items-center justify-between gap-2">
          <span>For learning. Check doses against local protocols.</span>
          <nav aria-label="Footer" className="flex gap-4">
            <Link to="/glossary" className="hover:text-foreground">
              Glossary
            </Link>
            <Link to="/progress" className="hover:text-foreground">
              Progress
            </Link>
            <a href="https://github.com/Knowledgesynthesis/CLINSTART-MD" className="hover:text-foreground">
              Source
            </a>
          </nav>
        </div>
      </footer>
      <BottomNav />
      <CommandPalette />
    </div>
  );
}
