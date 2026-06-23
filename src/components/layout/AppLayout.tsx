import { useEffect, useState, type ReactNode } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { SkipLink } from './SkipLink';

/**
 * Lightweight page transition wrapper. Uses CSS keyframes from
 * `animate-fade-up` for an editorial reveal without extra deps.
 */
function PageReveal({ children, routeKey }: { children: ReactNode; routeKey: string }) {
  const [show, setShow] = useState(true);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    setShow(false);
    const id = requestAnimationFrame(() => {
      setTick((t) => t + 1);
      setShow(true);
    });
    return () => cancelAnimationFrame(id);
  }, [routeKey]);

  return (
    <div
      key={tick}
      className={show ? 'animate-fade-up' : 'opacity-0'}
    >
      {children}
    </div>
  );
}

export function AppLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-full bg-pattern">
      <SkipLink />
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar onMenuClick={() => setOpen(true)} />

        <main
          id="main-content"
          className="h-0 min-h-0 flex-1 overflow-y-auto"
          tabIndex={-1}
        >
          <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-10 lg:pt-10">
            <PageReveal routeKey={location.pathname}>
              <Outlet />
            </PageReveal>
          </div>
        </main>
      </div>
    </div>
  );
}
