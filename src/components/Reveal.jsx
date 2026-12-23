import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function Reveal({
  as = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const Tag = as;
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return undefined;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const classes = `reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`;
  const inlineStyle = delay ? { '--reveal-delay': `${delay}ms` } : undefined;

  return (
    <Tag ref={ref} className={classes} style={inlineStyle} {...rest}>
      {children}
    </Tag>
  );
}
