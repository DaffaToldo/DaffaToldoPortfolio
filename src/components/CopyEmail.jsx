import { Link } from 'react-router-dom';

export default function CopyEmail({ email, showComposeLink = true }) {
  if (!email) return null;

  return (
    <div className="email-row">
      <a href={`mailto:${email}`} className="email-address">
        {email}
      </a>

      {showComposeLink ? (
        <Link
          to="/contact"
          className="icon-square-btn"
          aria-label="Go to contact page"
          title="Go to contact page"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M5.833 14.167L14.167 5.833M14.167 5.833H7.5M14.167 5.833V12.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      ) : null}
    </div>
  );
}
