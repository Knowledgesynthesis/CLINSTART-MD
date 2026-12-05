import { Link, NavLink } from 'react-router-dom';
import { Search, Trophy } from 'lucide-react';
import { navItems } from './nav';
import { ThemeToggle } from './ThemeToggle';
import { Logo } from './Logo';
import { useUi } from '@/stores/ui';
import { buttonClass } from '@/lib/styles';
import { cn } from '@/lib/utils';

export function Header() {
  const setPalette = useUi((s) => s.setPalette);
  const desktop = navItems.filter((n) => !['/glossary', '/progress'].includes(n.to));
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container flex h-14 items-center gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-semibold" aria-label="ClinStart MD home">
          <Logo className="h-7 w-7" />
          <span className="tracking-tight">
            ClinStart<span className="text-primary"> MD</span>
          </span>
        </Link>
        <nav aria-label="Main" className="ml-4 hidden items-center gap-0.5 lg:flex">
          {desktop.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                  isActive && 'bg-accent text-accent-foreground',
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPalette(true)}
            className="flex h-9 items-center gap-2 rounded-lg border bg-card px-3 text-sm text-muted-foreground transition-colors hover:bg-muted md:w-56"
            aria-label="Search (Ctrl+K)"
          >
            <Search className="h-4 w-4" />
            <span className="hidden md:inline">Search…</span>
            <kbd className="ml-auto hidden rounded border bg-muted px-1.5 font-mono text-[10px] md:inline">⌘K</kbd>
          </button>
          <NavLink to="/progress" className={buttonClass('ghost', 'icon', 'hidden sm:inline-flex')} aria-label="Progress">
            <Trophy className="h-5 w-5" />
          </NavLink>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
