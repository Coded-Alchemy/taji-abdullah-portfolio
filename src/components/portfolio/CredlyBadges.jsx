import React, { useEffect, useRef } from 'react';
import Reveal from './Reveal';

const BADGE_IDS = [
  'e452dd75-072a-4f76-8dc9-a28a008e78ee',
  '3448dd20-7c54-4f86-95e6-3b6196af1b99',
  '811a9a8f-4fcb-4b1b-94b6-0de1e084e18b',
  '98265b14-73f0-4d9f-b25f-f12bed6d8fd0',
  'eed3aea5-c53f-4dc1-a294-a8f93a9960ae',
  'd7bf3566-a84e-42b1-af69-d6d8451cfc99',
  '74a2e78d-64f5-454a-8e7f-306747da374d',
];

const SCRIPT_SRC = '//cdn.credly.com/assets/utilities/embed.js';

export default function CredlyBadges() {
  const containerRef = useRef(null);

  useEffect(() => {
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (existing) {
      // Script already loaded — re-trigger embed scan for our badges
      if (window.Credly && typeof window.Credly.scan === 'function') {
        window.Credly.scan();
      }
      return;
    }
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = SCRIPT_SRC;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="mt-14">
      <Reveal>
        <p className="mb-5 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Verified Badges
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <div
          ref={containerRef}
          className="flex flex-wrap items-start justify-center gap-6"
        >
          {BADGE_IDS.map((id) => (
            <div
              key={id}
              data-iframe-width="150"
              data-iframe-height="270"
              data-share-badge-id={id}
              data-share-badge-host="https://www.credly.com"
              style={{ width: 150, height: 270 }}
            />
          ))}
        </div>
      </Reveal>
    </div>
  );
}