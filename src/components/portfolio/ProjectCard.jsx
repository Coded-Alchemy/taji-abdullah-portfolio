import React from 'react';
import { Pencil, Trash2, ArrowUp, ArrowDown, Star, Check, Github, ExternalLink } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { safeUrl } from '@/lib/safeUrl';

const isPlaceholder = (v) => !v || v.startsWith('[');

const iconBtn =
  'inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card/90 text-muted-foreground backdrop-blur transition-colors hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed';

export default function ProjectCard({
  project,
  index,
  total,
  isOwner,
  editMode,
  busy,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
  onToggleFeatured,
}) {
  const p = project;
  const hasImage = !isPlaceholder(p.image_url);
  const hasGithub = !isPlaceholder(p.github_url);
  const hasLive = !isPlaceholder(p.live_url);
  const highlights = p.highlights || [];
  const stack = p.tech_stack || [];

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_-8px_rgba(37,99,235,0.18)] ${
        p.featured ? 'border-primary/50 ring-1 ring-primary/20' : 'border-border'
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {hasImage ? (
          <Image
            src={p.image_url}
            alt={p.title}
            fittingType="fill"
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-primary/20 via-primary/5 to-transparent" />
        )}
        {p.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground shadow">
            <Star className="h-3 w-3 fill-current" /> Featured
          </span>
        )}
        {isOwner && editMode && (
          <div className="absolute right-3 top-3 flex gap-1">
            <button onClick={onMoveUp} disabled={index === 0 || busy} className={iconBtn} aria-label="Move up">
              <ArrowUp className="h-4 w-4" />
            </button>
            <button onClick={onMoveDown} disabled={index === total - 1 || busy} className={iconBtn} aria-label="Move down">
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              onClick={onToggleFeatured}
              disabled={busy}
              className={`${iconBtn} ${p.featured ? 'text-primary border-primary/50' : ''}`}
              aria-label="Toggle featured"
            >
              <Star className={`h-4 w-4 ${p.featured ? 'fill-current' : ''}`} />
            </button>
            <button onClick={onEdit} disabled={busy} className={iconBtn} aria-label="Edit project">
              <Pencil className="h-4 w-4" />
            </button>
            <button onClick={onDelete} disabled={busy} className={iconBtn} aria-label="Delete project">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-semibold">{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

        {highlights.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {highlights.map((h, i) => (
              <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {stack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {stack.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-background/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {(hasGithub || hasLive) && (
          <div className="mt-4 flex flex-wrap gap-4 pt-1">
            {hasGithub && (
              <a
                href={safeUrl(p.github_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4" /> Code
              </a>
            )}
            {hasLive && (
              <a
                href={safeUrl(p.live_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                <ExternalLink className="h-4 w-4" /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}