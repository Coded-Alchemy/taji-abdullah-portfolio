import React from 'react';
import { Github, Linkedin, Mail, Globe } from 'lucide-react';

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/tajiabdullah', Icon: Linkedin },
  { label: 'Portfolio', href: 'https://coded-alchemy.github.io', Icon: Globe },
  { label: 'GitHub', href: 'https://github.com/coded-alchemy', Icon: Github },
  { label: 'Email', href: 'mailto:tajiabdullah1@gmail.com', Icon: Mail },
];

export default function Contact() {
  return (
    <footer id="contact" className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-5 py-[clamp(5rem,14vh,10rem)] sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">06 / Contact</p>
        <h2 className="mt-4 font-heading text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
          Let's secure
          <br />
          something.
        </h2>
        <p className="mt-6 max-w-lg text-base text-muted-foreground">
          Open to security analyst roles, collaborations, and conversations. The fastest way to
          reach me is email — I respond promptly.
        </p>

        <a
          href="mailto:tajiabdullah1@gmail.com"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          <Mail className="h-4 w-4" />
          tajiabdullah1@gmail.com
        </a>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border/60 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Taji Abdullah. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                aria-label={`Visit my ${label} profile`}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}