import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { BookOpen, HeartPulse, Home, LayoutGrid, ListChecks, X } from 'lucide-react';
import { navItems } from './nav';
import { cn } from '@/lib/utils';

const tab = 'flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-muted-foreground';

export function BottomNav() {
  const [more, setMore] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMore(false), [pathname]);

  const items = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/learn', label: 'Learn', icon: BookOpen },
    { to: '/cases', label: 'Cases', icon: HeartPulse },
    { to: '/quiz', label: 'Quiz', icon: ListChecks },
  ];

  return (
    <>
      {more && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="More sections">
          <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close menu" onClick={() => setMore(false)} />
          <div className="absolute inset-x-0 bottom-0 animate-fade-in rounded-t-2xl border-t bg-card p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">All sections</h2>
              <button type="button" onClick={() => setMore(false)} className="rounded-md p-1.5 hover:bg-muted" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="grid grid-cols-3 gap-2">
              {navItems.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      cn(
                        'flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center text-xs font-medium',
                        isActive ? 'border-primary/40 bg-accent text-accent-foreground' : 'bg-background',
                      )
                    }
                  >
                    <n.icon className="h-5 w-5" />
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 flex border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        {items.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cn(tab, isActive && 'text-primary')}>
            <n.icon className="h-5 w-5" />
            {n.label}
          </NavLink>
        ))}
        <button type="button" className={cn(tab, more && 'text-primary')} onClick={() => setMore(true)} aria-haspopup="dialog">
          <LayoutGrid className="h-5 w-5" />
          More
        </button>
      </nav>
    </>
  );
}
