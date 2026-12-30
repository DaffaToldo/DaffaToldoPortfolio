import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import { site } from '../lib/content';

const TOPICS = [
  'Full-Time Product Design',
  'Full-Time QA',
  'Brand Identity',
  'Freelance Project',
  'Something Else',
];

function formatSurabayaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'UTC+7';
  }
}

function SocialDisc({ label }) {
  const key = String(label || '').toLowerCase();
  if (key.includes('linkedin')) {
    return (
      <span className="social-badge-disc is-linkedin" aria-hidden="true">
        in
      </span>
    );
  }
  if (key.includes('dribbble')) {
    return (
      <span className="social-badge-disc is-dribbble" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5.6 9.6c4.5 0 8.5-.7 12.1-2.7M7.8 18.8c2.6-3.9 6.2-5.9 12.4-5.4M8.7 3.6c3.2 3.8 5.5 8.6 6.8 16.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }
  if (key.includes('behance')) {
    return (
      <span className="social-badge-disc is-behance" aria-hidden="true">
        Bē
      </span>
    );
  }
  return (
    <span className="social-badge-disc is-linkedin" aria-hidden="true">
      {String(label || '?').slice(0, 2)}
    </span>
  );
}

export default function Contact() {
  const [wibTime, setWibTime] = useState(() => formatSurabayaTime());
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle');
  const [replyTarget, setReplyTarget] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `Contact · ${site.name}`;
    const timer = window.setInterval(() => setWibTime(formatSurabayaTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const validate = () => {
    const next = {};
    if (!name.trim()) {
      next.name = 'Enter your name so I know who is reaching out.';
    }
    if (!senderEmail.trim()) {
      next.senderEmail = 'Enter an email address where I can reply.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      next.senderEmail = 'Enter a valid email address (for example, name@company.com).';
    }
    if (!message.trim()) {
      next.message = 'Add a short note about the role or project.';
    }
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitState === 'sending') return;

    const foundErrors = validate();
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      return;
    }

    if (honeypot) {
      setSubmitState('sent');
      return;
    }

    setSubmitState('sending');
    setErrorMessage('');

    try {
      const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          topic,
          message: message.trim(),
          _subject: `[${topic}] Inquiry from ${name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isOk =
        response.ok &&
        data?.success !== 'false' &&
        data?.success !== false;

      if (!isOk) {
        throw new Error(
          data?.message || 'Could not deliver your message right now.',
        );
      }

      setReplyTarget(senderEmail.trim());
      setName('');
      setSenderEmail('');
      setMessage('');
      setSubmitState('sent');
    } catch (err) {
      setSubmitState('error');
      setErrorMessage(
        err?.message ||
          'Could not send the message automatically. Please try again or email me directly.',
      );
    }
  };

  const cityName = (site.location || 'Surabaya').split(',')[0].trim();

  return (
    <div className="spine-shell spine-page">
      <div className="hatch-band" aria-hidden="true" />

      <Reveal as="section" className="panel" aria-labelledby="contact-page-heading">
        <div className="contact-hero-stack">
          <p className="section-title">Contact</p>

          <h1 id="contact-page-heading" className="display-title">
            {site.footerHeading}
          </h1>

          <p className="hero-subtitle">
            {site.contactIntro ||
              'Share a few lines about the role, team, or project scope. Submitting the form sends your message straight to my inbox, or you can reach out on LinkedIn.'}
          </p>

          <div className="social-badges-row">
            {(site.socials || []).length > 0 ? (
              <div className="social-badge-list" aria-label="Social profiles">
                {site.socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-badge-link"
                    aria-label={`${item.label} (opens in new tab)`}
                    title={item.label}
                  >
                    <SocialDisc label={item.label} />
                  </a>
                ))}
              </div>
            ) : null}

            {site.showAvailability && site.availability ? (
              <p className="availability-status">
                <span className="availability-dot" aria-hidden="true" />
                <span>
                  {site.availability} · {wibTime} WIB in {cityName}
                </span>
              </p>
            ) : null}
          </div>
        </div>
      </Reveal>

      <div className="hatch-band" aria-hidden="true" />

      <Reveal as="section" className="panel" delay={60} aria-labelledby="compose-heading">
        <div className="subblock-head" style={{ marginBottom: '1.75rem' }}>
          <h2 id="compose-heading" className="section-title">
            Send A Message
          </h2>
        </div>

        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <input
            type="text"
            name="_honey"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="sr-only"
            aria-hidden="true"
          />

          <div className="form-row-2col">
            <div className="field-group">
              <label htmlFor="contact-name" className="field-label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'err-contact-name' : undefined}
                className="field-input"
                onChange={(e) => {
                  setName(e.target.value);
                  if (submitState === 'sent') setSubmitState('idle');
                }}
              />
              {errors.name ? (
                <p id="err-contact-name" className="field-error" role="alert">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="field-group">
              <label htmlFor="contact-email" className="field-label">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={senderEmail}
                aria-invalid={Boolean(errors.senderEmail)}
                aria-describedby={errors.senderEmail ? 'err-contact-email' : undefined}
                className="field-input"
                onChange={(e) => {
                  setSenderEmail(e.target.value);
                  if (submitState === 'sent') setSubmitState('idle');
                }}
              />
              {errors.senderEmail ? (
                <p id="err-contact-email" className="field-error" role="alert">
                  {errors.senderEmail}
                </p>
              ) : null}
            </div>
          </div>

          <div className="field-group">
            <span id="topic-group-label" className="field-label">
              What would you like to discuss?
            </span>
            <div
              className="topic-pills"
              role="group"
              aria-labelledby="topic-group-label"
            >
              {TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="topic-pill"
                  aria-pressed={topic === item}
                  onClick={() => setTopic(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="contact-message" className="field-label">
              Project or role details
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Share the role or project scope, timeline, and team context."
              value={message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'err-contact-message' : undefined}
              className="field-textarea"
              onChange={(e) => {
                setMessage(e.target.value);
                if (submitState === 'sent') setSubmitState('idle');
              }}
            />
            {errors.message ? (
              <p id="err-contact-message" className="field-error" role="alert">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="contact-submit-row">
            <button
              type="submit"
              className="btn-primary is-lg"
              disabled={submitState === 'sending'}
              aria-busy={submitState === 'sending'}
            >
              {submitState === 'sending' ? (
                <>
                  <span className="btn-spinner" aria-hidden="true" />
                  <span>Sending...</span>
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </div>

          {submitState === 'sent' ? (
            <div className="form-success-box" role="status" aria-live="polite">
              <p style={{ fontWeight: 550 }}>Message sent to Daffa.</p>
              <p style={{ fontSize: 'var(--fs-small)' }}>
                Thanks for reaching out. I will get back to you
                {replyTarget ? ` at ${replyTarget}` : ''} soon.
              </p>
            </div>
          ) : null}

          {submitState === 'error' ? (
            <div className="form-error-box" role="alert">
              <p style={{ fontWeight: 550 }}>Message could not be sent</p>
              <p style={{ fontSize: 'var(--fs-small)' }}>{errorMessage}</p>
              <p style={{ fontSize: 'var(--fs-caption)' }}>
                Direct email:{' '}
                <a href={`mailto:${site.email}`} className="email-address" style={{ minHeight: 'auto', fontSize: 'inherit' }}>
                  {site.email}
                </a>
              </p>
            </div>
          ) : null}
        </form>
      </Reveal>
    </div>
  );
}
