'use client';

import { useEffect, useRef, useState } from 'react';

const RESUME_PATH = '/downloads/jay-be-gubot-professional-cv.pdf';

/** A small, accessible download interaction shared by the homepage and About page. */
export function ResumeDownloadButton({ className = '' }: { className?: string }) {
  const [isPreparing, setIsPreparing] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
  }, []);

  function downloadResume() {
    if (isPreparing) return;
    setIsPreparing(true);

    timeoutRef.current = window.setTimeout(() => {
      const link = document.createElement('a');
      link.href = RESUME_PATH;
      link.download = 'Jay-Be_Gubot_Professional_CV.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setIsPreparing(false);
    }, 820);
  }

  return (
    <button
      type="button"
      className={`resume-download-button${isPreparing ? ' is-preparing' : ''} ${className}`.trim()}
      onClick={downloadResume}
      disabled={isPreparing}
      aria-label="Download Jay-Be Gubot's professional CV as a PDF"
    >
      <span className="resume-download-button-label">{isPreparing ? 'Preparing CV' : 'Download my Resume / CV'}</span>
      <span className="resume-download-button-loader" aria-hidden="true" />
      <span className="resume-download-button-particles" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
      </span>
    </button>
  );
}
