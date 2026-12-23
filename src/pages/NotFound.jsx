import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../lib/content';

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found · ${site.name}`;
  }, []);

  return (
    <div className="container detail-page">
      <div className="panel state-box">
        <h1 className="detail-title">Page not found</h1>
        <p className="state-desc">
          That URL does not match any page on this portfolio.
        </p>
        <Link to="/" className="btn-primary">
          Return home
        </Link>
      </div>
    </div>
  );
}
