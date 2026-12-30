import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])';

export default function ExplorationModal({ exploration, onClose }) {
  const cardRef = useRef(null);
  const closeBtnRef = useRef(null);
  const swipeStartX = useRef(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const open = Boolean(exploration);
  const slides =
    open && exploration.slides?.length
      ? exploration.slides
      : open && exploration.image
        ? [{ image: exploration.image, caption: exploration.title }]
        : [];

  const total = slides.length;
  const safeIdx = total > 0 ? slideIdx % total : 0;
  const currentSlide = slides[safeIdx] || null;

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
      if (event.key === 'ArrowRight' && total > 1) {
        event.preventDefault();
        setSlideIdx((prev) => (prev + 1) % total);
        return;
      }
      if (event.key === 'ArrowLeft' && total > 1) {
        event.preventDefault();
        setSlideIdx((prev) => (prev - 1 + total) % total);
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
  }, [open, total, onClose]);

  if (!open || !currentSlide) return null;

  const handlePointerDown = (event) => {
    swipeStartX.current = event.clientX;
  };

  const handlePointerUp = (event) => {
    if (swipeStartX.current === null || total <= 1) return;
    const delta = event.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) {
        setSlideIdx((prev) => (prev + 1) % total);
      } else {
        setSlideIdx((prev) => (prev - 1 + total) % total);
      }
    }
  };

  return createPortal(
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
        aria-labelledby="exploration-modal-title"
      >
        <div className="modal-head">
          <div>
            <h2 id="exploration-modal-title" className="modal-title">
              {exploration.title}
            </h2>
            {exploration.subtitle ? (
              <p className="modal-sub">{exploration.subtitle}</p>
            ) : null}
          </div>

          <div className="modal-head-actions">
            {exploration.link ? (
              <a
                href={exploration.link}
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

            <button
              ref={closeBtnRef}
              type="button"
              className="icon-square-btn"
              aria-label="Close exploration preview"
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
        </div>

        <div
          className="carousel-stage-wrap"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <div className="carousel-stage is-contain">
            <img
              key={currentSlide.image}
              src={currentSlide.image}
              alt={currentSlide.caption || exploration.title}
              width="1400"
              height="1050"
            />
          </div>

          {total > 1 ? (
            <>
              <button
                type="button"
                className="carousel-nav-btn is-prev"
                aria-label="Previous slide"
                onClick={() => setSlideIdx((prev) => (prev - 1 + total) % total)}
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M12.5 15.833L6.667 10L12.5 4.167"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="carousel-nav-btn is-next"
                aria-label="Next slide"
                onClick={() => setSlideIdx((prev) => (prev + 1) % total)}
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M7.5 4.167L13.333 10L7.5 15.833"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          ) : null}
        </div>

        {total > 1 ? (
          <div className="carousel-thumbs" role="group" aria-label="Carousel slides">
            {slides.map((slide, idx) => (
              <button
                key={slide.image}
                type="button"
                className="carousel-thumb-btn"
                aria-label={`Slide ${idx + 1} of ${total}`}
                aria-current={idx === safeIdx ? 'true' : undefined}
                onClick={() => setSlideIdx(idx)}
              >
                <img
                  src={slide.image}
                  alt=""
                  width="336"
                  height="184"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        ) : null}

        {currentSlide.caption && currentSlide.caption !== exploration.title ? (
          <p className="carousel-caption">{currentSlide.caption}</p>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
