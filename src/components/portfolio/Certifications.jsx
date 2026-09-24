import React from 'react';
import { Award } from 'lucide-react';

const CERTS = [
  { name: 'CompTIA Security+', issuer: 'CompTIA', year: 'June 2025' },
  { name: 'ISC² Certified in Cybersecurity (CC)', issuer: 'ISC²', year: 'April 2025' },
  { name: 'Certified SOC Analyst (CSA)', issuer: 'EC-Council', year: 'March 2024' },
  { name: 'Google Cybersecurity Certificate', issuer: 'Google', year: 'September 2024' },
];

export default function Certifications() {
  return (
    <section id="certifications" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            05 / Certifications
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Credentials
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Four industry certifications earned during the pivot into security operations.
          </p>
        </div>

        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {CERTS.map((c, i) => (
            <li
              key={i}
              className="flex items-center justify-between gap-4 p-5 transition-colors hover:bg-accent/40"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-primary">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-heading text-base font-semibold">{c.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {c.issuer} · {c.year}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}