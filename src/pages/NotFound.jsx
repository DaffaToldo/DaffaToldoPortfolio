import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../lib/content';

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found · ${site.name}`;
  }, []);

  return (
    <div className="spine-shell spine-page">
      <div className="hatch-band" aria-hidden="true" />
      <div className="panel">
        <div className="state-box">
          <h1 className="section-title">Page not found</h1>
          <p className="state-desc">
            That URL does not match any page on this portfolio.
          </p>
          <Link to="/" className="btn-primary">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
