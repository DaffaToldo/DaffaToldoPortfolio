import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

function copyWithExecCommand(text) {
  const input = document.createElement('textarea');
  input.value = text;
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.top = '-9999px';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.focus();
  input.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(input);
  }
}

export default function CopyEmail({ email, showComposeLink = false }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!email) return null;

  const markCopied = () => {
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2400);
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        markCopied();
        return;
      }
    } catch {
      // Fall through to execCommand when Clipboard API permission is denied.
    }

    copyWithExecCommand(email);
    markCopied();
  };

  return (
    <div className="email-row">
      <a href={`mailto:${email}`} className="email-address">
        {email}
      </a>

      {showComposeLink ? (
        <Link
          to="/contact"
          className="icon-square-btn"
          aria-label="Open contact form"
          title="Open contact form"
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

      <button
        type="button"
        className={`copy-btn${copied ? ' is-copied' : ''}`}
        onClick={handleCopy}
        aria-label={copied ? 'Email address copied' : `Copy email address ${email}`}
      >
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  );
}
