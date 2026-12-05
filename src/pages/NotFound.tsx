import { Link } from 'react-router-dom';
import { buttonClass } from '@/lib/styles';

export default function NotFound() {
  return (
    <div className="container max-w-lg py-20 text-center">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The link may be outdated. Search or start from the conditions list.</p>
      <div className="mt-6 flex justify-center gap-2">
        <Link to="/" className={buttonClass('outline')}>
          Home
        </Link>
        <Link to="/learn" className={buttonClass('primary')}>
          Browse conditions
        </Link>
      </div>
    </div>
  );
}
