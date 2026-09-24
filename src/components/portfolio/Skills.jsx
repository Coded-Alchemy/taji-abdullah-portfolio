import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useEditMode } from './EditModeContext';
import { useToast } from '@/components/ui/use-toast';
import SkillGroup from './SkillGroup';
import Reveal from './Reveal';

export default function Skills() {
  const { isOwner, editMode } = useEditMode();
  const { toast } = useToast();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [pendingCategories, setPendingCategories] = useState([]);
  const [newCat, setNewCat] = useState('');
  const [addingCat, setAddingCat] = useState(false);

  const fetchSkills = useCallback(async () => {
    try {
      const list = await base44.entities.Skill.list();
      setSkills(list);
    } catch {
      setSkills([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const categoryOrder = [];
  const groups = {};
  for (const s of skills) {
    if (!groups[s.category]) {
      groups[s.category] = [];
      categoryOrder.push(s.category);
    }
    groups[s.category].push(s);
  }
  for (const c of pendingCategories) {
    if (!groups[c]) {
      groups[c] = [];
      categoryOrder.push(c);
    }
  }

  const nextOrder = (cat) => {
    const arr = groups[cat] || [];
    return arr.reduce((m, s) => Math.max(m, s.order ?? 0), 0) + 1;
  };

  const addSkill = async (category, name) => {
    setBusy(true);
    try {
      await base44.entities.Skill.create({ category, name, order: nextOrder(category) });
      await fetchSkills();
      setPendingCategories((pc) => pc.filter((c) => c !== category));
      toast({ title: 'Skill added' });
    } catch {
      toast({ title: 'Add failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const removeSkill = async (s) => {
    setBusy(true);
    try {
      await base44.entities.Skill.delete(s.id);
      await fetchSkills();
      toast({ title: 'Skill removed' });
    } catch {
      toast({ title: 'Remove failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const removeCategory = async (category) => {
    if (!window.confirm(`Remove the "${category}" category and all its skills?`)) return;
    if (pendingCategories.includes(category)) {
      setPendingCategories((pc) => pc.filter((c) => c !== category));
      return;
    }
    setBusy(true);
    try {
      await base44.entities.Skill.deleteMany({ category });
      await fetchSkills();
      toast({ title: 'Category removed' });
    } catch {
      toast({ title: 'Remove failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const addCategory = () => {
    const name = newCat.trim();
    if (!name) return;
    if (categoryOrder.includes(name)) {
      toast({ title: 'Category already exists', variant: 'destructive' });
      return;
    }
    setPendingCategories((pc) => [...pc, name]);
    setNewCat('');
    setAddingCat(false);
  };

  return (
    <section id="skills" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
        <div className="mb-12 flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">04 / Skills</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              The Engine Room
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Grouped by category — the toolkit behind detection engineering and security operations.
            </p>
          </div>
          {isOwner && editMode && !addingCat && (
            <button
              onClick={() => setAddingCat(true)}
              disabled={busy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" /> New Category
            </button>
          )}
        </div>
        </Reveal>

        {addingCat && (
          <div className="mb-6 flex flex-wrap gap-2">
            <input
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCategory();
                }
              }}
              placeholder="Category name"
              autoFocus
              className="w-64 rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-ring"
            />
            <button
              onClick={addCategory}
              className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
            >
              Add
            </button>
            <button
              onClick={() => {
                setAddingCat(false);
                setNewCat('');
              }}
              className="rounded-md border border-border px-3 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : categoryOrder.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border py-16 text-center text-muted-foreground">
            {isOwner && editMode
              ? 'No categories yet — click "New Category" to start.'
              : 'No skills to show yet.'}
          </div>
        ) : (
          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {categoryOrder.map((cat, i) => (
              <Reveal key={cat} delay={i * 0.06} className="h-full">
                <SkillGroup
                  key={cat}
                category={cat}
                skills={groups[cat]}
                isOwner={isOwner}
                editMode={editMode}
                busy={busy}
                onAddSkill={addSkill}
                onRemoveSkill={removeSkill}
                onRemoveCategory={removeCategory}
              />
                </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}