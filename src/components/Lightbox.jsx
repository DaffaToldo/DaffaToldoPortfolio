import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])';

export default function Lightbox({ items = [], index, onClose, onChangeIndex }) {
  const cardRef = useRef(null);
  const closeBtnRef = useRef(null);
  const open = typeof index === 'number' && index >= 0 && index < items.length;
  const current = open ? items[index] : null;

  useEffect(() => {
    if (!open) return undefined;
    const prevActive = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight' && items.length > 1) {
        event.preventDefault();
        onChangeIndex((index + 1) % items.length);
        return;
      }
      if (event.key === 'ArrowLeft' && items.length > 1) {
        event.preventDefault();
        onChangeIndex((index - 1 + items.length) % items.length);
        return;
      }
      if (event.key === 'Tab' && cardRef.current) {
        const nodes = Array.from(cardRef.current.querySelectorAll(FOCUSABLE_SELECTOR));
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (prevActive && typeof prevActive.focus === 'function') {
        prevActive.focus();
      }
    };
  }, [open, index, items.length, onClose, onChangeIndex]);

  if (!open || !current) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={cardRef}
        className="lightbox-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
      >
        <div className="modal-head">
          <div>
            <h2 id="lightbox-title" className="modal-title">
              {current.title || current.caption || 'Preview'}
            </h2>
            {items.length > 1 ? (
              <p className="modal-sub">
                {index + 1} of {items.length}
              </p>
            ) : null}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            aria-label="Close image preview"
            onClick={onClose}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="lightbox-stage">
          <img
            src={current.image}
            alt={current.title || current.caption || 'Design preview'}
            width="1400"
            height="1050"
          />
        </div>

        <div className="lightbox-bar">
          {items.length > 1 ? (
            <div className="refs-controls">
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="Previous image"
                onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="Next image"
                onClick={() => onChangeIndex((index + 1) % items.length)}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : (
            <span />
          )}

          {current.link ? (
            <a
              href={current.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span>View on Dribbble</span>
              <span className="ext-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
