import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Loader2, Upload, X, Plus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import { Image } from '@/components/ui/image';

const isPlaceholder = (v) => !v || v.startsWith('[');

export default function EditProjectDialog({ open, onOpenChange, project, onSave, busy }) {
  const { toast } = useToast();
  const [form, setForm] = useState(null);
  const [tagInput, setTagInput] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (open) {
      setForm({
        title: project?.title || '',
        description: project?.description || '',
        highlights: project?.highlights || [],
        tech_stack: project?.tech_stack || [],
        github_url: project?.github_url || '',
        live_url: project?.live_url || '',
        image_url: project?.image_url || '',
        featured: project?.featured ?? false,
      });
      setTagInput('');
    }
  }, [project, open]);

  if (!form) return null;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !form.tech_stack.includes(t)) set('tech_stack', [...form.tech_stack, t]);
    setTagInput('');
  };
  const removeTag = (t) => set('tech_stack', form.tech_stack.filter((x) => x !== t));

  const addHighlight = () => set('highlights', [...form.highlights, '']);
  const updateHighlight = (i, v) =>
    set('highlights', form.highlights.map((h, idx) => (idx === i ? v : h)));
  const removeHighlight = (i) => set('highlights', form.highlights.filter((_, idx) => idx !== i));

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      set('image_url', file_url);
    } catch {
      toast({ title: 'Upload failed', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const submit = () => {
    if (!form.title.trim()) {
      toast({ title: 'Title is required', variant: 'destructive' });
      return;
    }
    onSave({ ...form, highlights: form.highlights.filter((h) => h.trim()) });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{project ? 'Edit Project' : 'Add Project'}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
              {!isPlaceholder(form.image_url) ? (
                <Image src={form.image_url} alt="" fittingType="fill" className="h-full w-full" />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-primary/20 to-transparent" />
              )}
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-accent">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              Upload screenshot
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="p_title">Title</Label>
            <Input id="p_title" value={form.title} onChange={(e) => set('title', e.target.value)} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="p_desc">Description</Label>
            <Textarea
              id="p_desc"
              rows={3}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <Label>Highlights</Label>
            <div className="space-y-2">
              {form.highlights.map((h, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    value={h}
                    onChange={(e) => updateHighlight(i, e.target.value)}
                    placeholder="Outcome bullet"
                  />
                  <button
                    onClick={() => removeHighlight(i)}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-destructive"
                    aria-label="Remove highlight"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addHighlight}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                <Plus className="h-4 w-4" /> Add highlight
              </button>
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Tech Stack</Label>
            {form.tech_stack.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.tech_stack.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-background/50 px-2 py-0.5 text-xs"
                  >
                    {t}
                    <button onClick={() => removeTag(t)} aria-label={`Remove ${t}`}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Add tech and press Enter"
              />
              <Button type="button" variant="outline" onClick={addTag}>
                Add
              </Button>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="p_github">GitHub URL</Label>
            <Input
              id="p_github"
              value={form.github_url}
              onChange={(e) => set('github_url', e.target.value)}
              placeholder="https://github.com/..."
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="p_live">Live URL</Label>
            <Input
              id="p_live"
              value={form.live_url}
              onChange={(e) => set('live_url', e.target.value)}
              placeholder="https://..."
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <Label htmlFor="p_featured">Featured</Label>
              <p className="text-xs text-muted-foreground">Pin this project to the top</p>
            </div>
            <Switch
              id="p_featured"
              checked={form.featured}
              onCheckedChange={(v) => set('featured', v)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={busy}>
            {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}