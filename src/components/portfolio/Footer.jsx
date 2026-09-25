import React from 'react';
import { Github, Linkedin, Award } from 'lucide-react';
import { useEditMode } from './EditModeContext';
import { safeUrl } from '@/lib/safeUrl';

const isPlaceholder = (v) => !v || v.startsWith('[');

export default function Footer() {
  const { profile } = useEditMode();
  const name = profile?.full_name || 'Taji Abdullah';
  const linkedin = profile?.linkedin_url;
  const github = profile?.github_url;
  const credly = profile?.credly_url;

  return (
    <footer className="border-t border-border/60 bg-card/30">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-heading text-lg font-bold">{name}</p>
          </div>
          <div className="flex items-center gap-3">
            {!isPlaceholder(linkedin) && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {!isPlaceholder(github) && (
              <a
                href={safeUrl(github)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {!isPlaceholder(credly) && (
              <a
                href={safeUrl(credly)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                aria-label="Credly"
              >
                <Award className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
        <div className="mt-8 border-t border-border/60 pt-6 text-center">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}