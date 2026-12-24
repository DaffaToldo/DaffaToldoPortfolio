import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])';

export default function ResumeModal({ open, onClose, resumes = [], triggerRef }) {
  const cardRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const triggerEl = triggerRef?.current;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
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
      triggerEl?.focus();
    };
  }, [open, onClose, triggerRef]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={cardRef}
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        <div className="modal-head">
          <div>
            <h2 id="resume-modal-title" className="modal-title">
              Choose a resume
            </h2>
            <p className="modal-sub">
              Pick the version tailored to the role you are hiring for.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            aria-label="Close resume dialog"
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

        {resumes.length === 0 ? (
          <div className="state-box">
            <p className="state-title">No resume uploaded yet</p>
            <p className="state-desc">
              Upload a PDF in Site Settings inside /admin to list it here.
            </p>
          </div>
        ) : (
          <div className="resume-grid-2col">
            {resumes.map((item) => (
              <div key={item.label} className="resume-card">
                <div style={{ display: 'grid', gap: '0.85rem' }}>
                  {item.image ? (
                    <div className="resume-thumb">
                      <img
                        src={item.image}
                        alt={`${item.label} preview`}
                        width="640"
                        height="440"
                        loading="lazy"
                      />
                    </div>
                  ) : null}
                  <div>
                    <p className="resume-label">{item.label}</p>
                    {item.description ? (
                      <p className="resume-desc">{item.description}</p>
                    ) : null}
                  </div>
                </div>

                <div className="resume-actions">
                  <a
                    href={item.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>View Resume</span>
                    <span className="ext-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  <a href={item.file} download className="btn-secondary">
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
