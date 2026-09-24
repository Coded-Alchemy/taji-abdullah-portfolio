import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

export default function SkillGroup({
  category,
  skills,
  isOwner,
  editMode,
  busy,
  onAddSkill,
  onRemoveSkill,
  onRemoveCategory,
}) {
  const [newSkill, setNewSkill] = useState('');
  const sorted = [...skills].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const add = () => {
    const name = newSkill.trim();
    if (!name) return;
    onAddSkill(category, name);
    setNewSkill('');
  };

  return (
    <div className="h-full bg-card p-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-mono text-xs uppercase tracking-widest text-primary">{category}</h3>
        {isOwner && editMode && (
          <button
            onClick={() => onRemoveCategory(category)}
            disabled={busy}
            className="text-muted-foreground transition-colors hover:text-destructive disabled:opacity-40"
            aria-label={`Remove ${category} category`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {sorted.map((s) => (
          <li
            key={s.id}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/50 px-2.5 py-1 text-sm font-medium text-foreground"
          >
            {s.name}
            {isOwner && editMode && (
              <button
                onClick={() => onRemoveSkill(s)}
                disabled={busy}
                className="text-muted-foreground transition-colors hover:text-destructive disabled:opacity-40"
                aria-label={`Remove ${s.name}`}
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </li>
        ))}
        {isOwner && editMode && (
          <li className="inline-flex items-center gap-1">
            <input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  add();
                }
              }}
              placeholder="Add skill"
              className="w-28 rounded-md border border-dashed border-border bg-transparent px-2 py-1 text-sm outline-none focus:border-primary"
            />
            <button
              onClick={add}
              disabled={busy}
              className="text-primary disabled:opacity-40"
              aria-label="Add skill"
            >
              <Plus className="h-4 w-4" />
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}