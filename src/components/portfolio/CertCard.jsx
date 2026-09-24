import React from 'react';
import { Award, ExternalLink, Pencil, Trash2 } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { safeUrl } from '@/lib/safeUrl';

const isPlaceholder = (v) => !v || v.startsWith('[');

export default function CertCard({ cert, isOwner, editMode, busy, onEdit, onDelete }) {
  const c = cert;
  const hasBadge = !isPlaceholder(c.badge_image);
  const hasUrl = !isPlaceholder(c.credential_url);
  const inProgress = c.status === 'In Progress';

  return (
    <article className="relative flex h-full flex-col items-start rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
      {isOwner && editMode && (
        <div className="absolute right-3 top-3 flex gap-1">
          <button
            onClick={onEdit}
            disabled={busy}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-primary disabled:opacity-40"
            aria-label="Edit certification"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={onDelete}
            disabled={busy}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-destructive disabled:opacity-40"
            aria-label="Delete certification"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
        {hasBadge ? (
          <Image src={c.badge_image} alt={c.name} fittingType="fill" className="h-full w-full" />
        ) : (
          <Award className="h-8 w-8 text-primary" />
        )}
      </div>

      <h3 className="mt-4 font-heading text-base font-semibold leading-snug">{c.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
      {c.date_earned && <p className="mt-1 font-mono text-xs text-muted-foreground">{c.date_earned}</p>}

      <div className="mt-4 flex items-center gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            inProgress
              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
              : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${inProgress ? 'bg-amber-500' : 'bg-emerald-500'}`} />
          {c.status}
        </span>
        {hasUrl && (
          <a
            href={safeUrl(c.credential_url)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Verify
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}