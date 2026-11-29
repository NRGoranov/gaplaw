'use client';

import { useEffect, useState } from 'react';

export const ScrollToTop = ({ label }: { label: string }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-10 right-6 z-30 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-primary p-3 text-primary-ink shadow-luxury transition hover:bg-primary-hover"
      aria-label={label}
    >
      ↑
    </button>
  );
};

