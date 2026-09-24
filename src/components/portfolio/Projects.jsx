import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useEditMode } from './EditModeContext';
import { useToast } from '@/components/ui/use-toast';
import ProjectCard from './ProjectCard';
import EditProjectDialog from './EditProjectDialog';
import Reveal from './Reveal';

function sortProjects(list) {
  return [...list].sort((a, b) => {
    const fa = a.featured ? 0 : 1;
    const fb = b.featured ? 0 : 1;
    if (fa !== fb) return fa - fb;
    return (a.order ?? 0) - (b.order ?? 0);
  });
}

export default function Projects() {
  const { isOwner, editMode } = useEditMode();
  const { toast } = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);

  const fetchProjects = useCallback(async () => {
    try {
      const list = await base44.entities.Project.list();
      setProjects(sortProjects(list));
    } catch {
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleSave = async (data) => {
    setBusy(true);
    try {
      if (editing) {
        await base44.entities.Project.update(editing.id, data);
      } else {
        await base44.entities.Project.create({ ...data, order: projects.length });
      }
      await fetchProjects();
      setDialogOpen(false);
      setEditing(null);
      toast({ title: editing ? 'Project updated' : 'Project added' });
    } catch {
      toast({ title: 'Save failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (p) => {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    setBusy(true);
    try {
      await base44.entities.Project.delete(p.id);
      await fetchProjects();
      toast({ title: 'Project deleted' });
    } catch {
      toast({ title: 'Delete failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const handleToggleFeatured = async (p) => {
    try {
      await base44.entities.Project.update(p.id, { featured: !p.featured });
      await fetchProjects();
    } catch {
      toast({ title: 'Update failed', variant: 'destructive' });
    }
  };

  const move = async (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= projects.length) return;
    const a = projects[i];
    const b = projects[j];
    setBusy(true);
    try {
      await base44.entities.Project.bulkUpdate([
        { id: a.id, order: b.order },
        { id: b.id, order: a.order },
      ]);
      await fetchProjects();
    } catch {
      toast({ title: 'Reorder failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const openNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };
  const openEdit = (p) => {
    setEditing(p);
    setDialogOpen(true);
  };

  return (
    <section id="projects" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
        <div className="mb-12 flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">03 / Projects</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              The Lab — Proof of Work
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Selected projects and accomplishments — detection engineering, threat research, and
              hands-on infrastructure work.
            </p>
          </div>
          {isOwner && editMode && (
            <button
              onClick={openNew}
              disabled={busy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" /> Add Project
            </button>
          )}
        </div>
        </Reveal>

        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border py-16 text-center text-muted-foreground">
            {isOwner && editMode
              ? 'No projects yet — click “Add Project” to create one.'
              : 'No projects to show yet.'}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.07} className="h-full">
                <ProjectCard
                key={p.id}
                project={p}
                index={i}
                total={projects.length}
                isOwner={isOwner}
                editMode={editMode}
                busy={busy}
                onEdit={() => openEdit(p)}
                onDelete={() => handleDelete(p)}
                onMoveUp={() => move(i, -1)}
                onMoveDown={() => move(i, 1)}
                onToggleFeatured={() => handleToggleFeatured(p)}
              />
                </Reveal>
            ))}
          </div>
        )}
      </div>

      <EditProjectDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        project={editing}
        onSave={handleSave}
        busy={busy}
      />
    </section>
  );
}