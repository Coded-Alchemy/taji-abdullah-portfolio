import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2, Upload, Award } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import { Image } from '@/components/ui/image';

const isPlaceholder = (v) => !v || v.startsWith('[');

export default function EditCertificationDialog({ open, onOpenChange, cert, onSave, busy }) {
  const { toast } = useToast();
  const [form, setForm] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (open) {
      setForm({
        name: cert?.name || '',
        issuer: cert?.issuer || '',
        date_earned: cert?.date_earned || '',
        status: cert?.status || 'Earned',
        credential_url: cert?.credential_url || '',
        badge_image: cert?.badge_image || '',
      });
    }
  }, [cert, open]);

  if (!form) return null;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      set('badge_image', file_url);
    } catch {
      toast({ title: 'Upload failed', variant: 'destructive' });
    } finally {
      setUploading(false);
    }
  };

  const submit = () => {
    if (!form.name.trim() || !form.issuer.trim()) {
      toast({ title: 'Name and issuer are required', variant: 'destructive' });
      return;
    }
    onSave(form);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{cert ? 'Edit Certification' : 'Add Certification'}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
              {!isPlaceholder(form.badge_image) ? (
                <Image src={form.badge_image} alt="" fittingType="fill" className="h-full w-full" />
              ) : (
                <Award className="h-8 w-8 text-primary" />
              )}
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-accent">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              Upload badge
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            </label>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="c_name">Name</Label>
            <Input id="c_name" value={form.name} onChange={(e) => set('name', e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c_issuer">Issuer</Label>
            <Input id="c_issuer" value={form.issuer} onChange={(e) => set('issuer', e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c_date">Date Earned</Label>
            <Input
              id="c_date"
              value={form.date_earned}
              onChange={(e) => set('date_earned', e.target.value)}
              placeholder="e.g. June 2025"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c_status">Status</Label>
            <select
              id="c_status"
              value={form.status}
              onChange={(e) => set('status', e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm outline-none focus:ring-1 focus:ring-ring"
            >
              <option value="Earned">Earned</option>
              <option value="In Progress">In Progress</option>
            </select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c_url">Credential URL</Label>
            <Input
              id="c_url"
              value={form.credential_url}
              onChange={(e) => set('credential_url', e.target.value)}
              placeholder="https://..."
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