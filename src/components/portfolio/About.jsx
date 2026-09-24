import React, { useState } from 'react';
import { Pencil } from 'lucide-react';
import { useEditMode } from './EditModeContext';
import EditProfileDialog from './EditProfileDialog';
import Reveal from './Reveal';

export default function About() {
  const { profile, isOwner, editMode } = useEditMode();
  const [editOpen, setEditOpen] = useState(false);
  const bio = profile?.bio || '';

  const paragraphs = bio.split('\n').map((p) => p.trim()).filter(Boolean);

  return (
    <section id="about" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">01 / About</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              About Me
            </h2>
          </div>
          {isOwner && editMode && (
            <button
              onClick={() => setEditOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
          )}
        </div>
        </Reveal>

        <Reveal delay={0.1}>
        <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
          {paragraphs.length > 0 ? (
            paragraphs.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <p className="text-muted-foreground/60">No bio yet.</p>
          )}
        </div>
        </Reveal>
      </div>

      <EditProfileDialog open={editOpen} onOpenChange={setEditOpen} />
    </section>
  );
}