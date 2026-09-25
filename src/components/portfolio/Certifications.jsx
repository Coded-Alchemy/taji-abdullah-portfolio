import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useEditMode } from './EditModeContext';
import { useToast } from '@/components/ui/use-toast';
import CertCard from './CertCard';
import EditCertificationDialog from './EditCertificationDialog';
import CredlyBadges from './CredlyBadges';
import Reveal from './Reveal';

function parseDate(s) {
  const d = new Date(s);
  return isNaN(d.getTime()) ? 0 : d.getTime();
}

function sortCerts(list) {
  return [...list].sort((a, b) => {
    const ea = a.status === 'Earned' ? 0 : 1;
    const eb = b.status === 'Earned' ? 0 : 1;
    if (ea !== eb) return ea - eb;
    return parseDate(b.date_earned) - parseDate(a.date_earned);
  });
}

export default function Certifications() {
  const { isOwner, editMode } = useEditMode();
  const { toast } = useToast();
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchCerts = useCallback(async () => {
    try {
      const list = await base44.entities.Certification.list();
      setCerts(sortCerts(list));
    } catch {
      setCerts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCerts();
  }, [fetchCerts]);

  const handleSave = async (data) => {
    setBusy(true);
    try {
      if (editing) {
        await base44.entities.Certification.update(editing.id, data);
      } else {
        await base44.entities.Certification.create(data);
      }
      await fetchCerts();
      setDialogOpen(false);
      setEditing(null);
      toast({ title: editing ? 'Certification updated' : 'Certification added' });
    } catch {
      toast({ title: 'Save failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (c) => {
    if (!window.confirm(`Delete "${c.name}"?`)) return;
    setBusy(true);
    try {
      await base44.entities.Certification.delete(c.id);
      await fetchCerts();
      toast({ title: 'Certification deleted' });
    } catch {
      toast({ title: 'Delete failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="certifications" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
        <div className="mb-12 flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              05 / Certifications
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Credentials
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Industry certifications earned during the pivot into security operations.
            </p>
          </div>
          {isOwner && editMode && (
            <button
              onClick={() => {
                setEditing(null);
                setDialogOpen(true);
              }}
              disabled={busy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" /> Add Certification
            </button>
          )}
        </div>
        </Reveal>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : certs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border py-16 text-center text-muted-foreground">
            {isOwner && editMode
              ? 'No certifications yet — click "Add Certification".'
              : 'No certifications to show yet.'}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certs.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.07} className="h-full">
                <CertCard
                  key={c.id}
                cert={c}
                isOwner={isOwner}
                editMode={editMode}
                busy={busy}
                onEdit={() => {
                  setEditing(c);
                  setDialogOpen(true);
                }}
                onDelete={() => handleDelete(c)}
              />
                </Reveal>
            ))}
          </div>
        )}

        <CredlyBadges />
      </div>

      <EditCertificationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        cert={editing}
        onSave={handleSave}
        busy={busy}
      />
    </section>
  );
}