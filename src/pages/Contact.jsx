import { useEffect, useState } from 'react';
import CopyEmail from '../components/CopyEmail';
import Reveal from '../components/Reveal';
import { site } from '../lib/content';

const TOPICS = [
  'Full-time Product Design',
  'Full-time QA',
  'Brand Identity',
  'Freelance Project',
  'Something else',
];

function formatJakartaTime() {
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

function copyTextFallback(text) {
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

export default function Contact({ onOpenResume }) {
  const [jakartaTime, setJakartaTime] = useState(() => formatJakartaTime());
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [preparedMail, setPreparedMail] = useState(null);
  const [msgCopied, setMsgCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `Contact · ${site.name}`;
    const timer = window.setInterval(() => setJakartaTime(formatJakartaTime()), 30000);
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

  const handleSubmit = (event) => {
    event.preventDefault();
    const foundErrors = validate();
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      setPreparedMail(null);
      return;
    }

    const subject = `[${topic}] Inquiry from ${name.trim()}`;
    const bodyLines = [
      `Hi Daffa,`,
      '',
      message.trim(),
      '',
      `Name: ${name.trim()}`,
      `Reply-to: ${senderEmail.trim()}`,
      `Topic: ${topic}`,
    ];
    const bodyText = bodyLines.join('\n');
    const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    setPreparedMail({
      subject,
      bodyText: `To: ${site.email}\nSubject: ${subject}\n\n${bodyText}`,
      mailtoHref,
    });
    setMsgCopied(false);
    window.location.href = mailtoHref;
  };

  const handleCopyMessage = async () => {
    if (!preparedMail) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(preparedMail.bodyText);
        setMsgCopied(true);
        return;
      }
    } catch {
      // Fall back to execCommand when Clipboard API permission is unavailable.
    }
    copyTextFallback(preparedMail.bodyText);
    setMsgCopied(true);
  };

  return (
    <div className="container page-stack">
      <Reveal as="section" className="panel" aria-labelledby="contact-page-heading">
        <div className="hero-inner">
          <p className="mono-eyebrow">Contact</p>

          <h1 id="contact-page-heading" className="hero-headline">
            {site.footerHeading}
          </h1>

          <p className="hero-subtitle">
            {site.contactIntro ||
              'Share a few lines about the role, team, or project scope. Submitting the form prepares an email straight to my inbox, or you can reach out directly below.'}
          </p>

          <p className="availability-status" style={{ paddingTop: '0.25rem' }}>
            <span className="availability-dot" aria-hidden="true" />
            <span>
              {site.availability} · {jakartaTime} WIB in Jakarta
            </span>
          </p>
        </div>

        <div className="contact-channels-grid">
          <div className="channel-card">
            <div style={{ display: 'grid', gap: '0.35rem' }}>
              <p className="channel-label">Direct email</p>
              <p className="work-summary">
                Best for full-time roles, project briefs, or design and QA questions.
              </p>
            </div>
            <CopyEmail email={site.email} />
          </div>

          <div className="channel-card">
            <div style={{ display: 'grid', gap: '0.35rem' }}>
              <p className="channel-label">Elsewhere &amp; resumes</p>
              <p className="work-summary">
                Connect on LinkedIn, inspect design work, or grab my tailored resume PDF.
              </p>
            </div>
            <div className="channel-actions">
              {(site.socials || []).map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>{item.label}</span>
                  <span className="ext-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
              <button
                type="button"
                className="btn-secondary"
                onClick={onOpenResume}
              >
                Resumes
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="panel" delay={60} aria-labelledby="compose-heading">
        <div className="subblock-head" style={{ marginBottom: '1.5rem' }}>
          <h2 id="compose-heading" className="section-title">
            Send a message
          </h2>
          <p className="subblock-desc">
            All fields are required. Your default mail app opens pre-filled, with a one-click copy option for webmail.
          </p>
        </div>

        <form className="contact-form" noValidate onSubmit={handleSubmit}>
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
                onChange={(e) => setName(e.target.value)}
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
                onChange={(e) => setSenderEmail(e.target.value)}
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
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Share the role or project scope, timeline, and team context."
              value={message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'err-contact-message' : undefined}
              className="field-textarea"
              onChange={(e) => setMessage(e.target.value)}
            />
            {errors.message ? (
              <p id="err-contact-message" className="field-error" role="alert">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div>
            <button type="submit" className="btn-primary">
              Send message
            </button>
          </div>

          {preparedMail ? (
            <div className="form-success-box" role="status" aria-live="polite">
              <p style={{ fontWeight: 550 }}>
                Email draft prepared for {site.email}.
              </p>
              <p style={{ fontSize: 'var(--fs-caption)' }}>
                If your browser uses webmail instead of a desktop mail app, copy the formatted message below or open your mail client directly.
              </p>
              <div className="channel-actions">
                <a href={preparedMail.mailtoHref} className="btn-primary">
                  Open mail app
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCopyMessage}
                >
                  {msgCopied ? 'Message copied' : 'Copy formatted message'}
                </button>
              </div>
            </div>
          ) : null}
        </form>
      </Reveal>
    </div>
  );
}
