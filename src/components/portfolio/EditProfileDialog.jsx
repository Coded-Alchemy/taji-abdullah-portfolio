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
import { Loader2, Upload } from 'lucide-react';
import { useEditMode } from './EditModeContext';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import { Image } from '@/components/ui/image';

const isPlaceholder = (v) => !v || v.startsWith('[');

export default function EditProfileDialog({ open, onOpenChange }) {
  const { profile, updateProfile } = useEditMode();
  const { toast } = useToast();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  useEffect(() => {
    if (profile && open) {
      setForm({
        full_name: profile.full_name || '',
        headline: profile.headline || '',
        bio: profile.bio || '',
        location: profile.location || '',
        email: profile.email || '',
        linkedin_url: profile.linkedin_url || '',
        github_url: profile.github_url || '',
        credly_url: profile.credly_url || '',
        resume_url: profile.resume_url || '',
        avatar_image: profile.avatar_image || '',
        open_to_work: profile.open_to_work ?? true,
      });
    }
  }, [profile, open]);

  if (!form) return null;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      set('avatar_image', file_url);
    } catch {
      toast({ title: 'Upload failed', description: 'Could not upload avatar image.', variant: 'destructive' });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingResume(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      set('resume_url', file_url);
    } catch {
      toast({ title: 'Upload failed', description: 'Could not upload resume file.', variant: 'destructive' });
    } finally {
      setUploadingResume(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile(form);
      toast({ title: 'Profile updated' });
      onOpenChange(false);
    } catch {
      toast({ title: 'Save failed', description: 'Could not save profile.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
              {!isPlaceholder(form.avatar_image) ? (
                <Image src={form.avatar_image} alt="Avatar" fittingType="fill" className="h-full w-full" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                  None
                </div>
              )}
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-accent">
              {uploadingAvatar ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              Upload avatar
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
            </label>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="full_name">Full Name</Label>
            <Input id="full_name" value={form.full_name} onChange={(e) => set('full_name', e.target.value)} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="headline">Headline</Label>
            <Input id="headline" value={form.headline} onChange={(e) => set('headline', e.target.value)} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" rows={6} value={form.bio} onChange={(e) => set('bio', e.target.value)} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" value={form.location} onChange={(e) => set('location', e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="linkedin_url">LinkedIn URL</Label>
            <Input id="linkedin_url" value={form.linkedin_url} onChange={(e) => set('linkedin_url', e.target.value)} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="github_url">GitHub URL</Label>
            <Input id="github_url" value={form.github_url} onChange={(e) => set('github_url', e.target.value)} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="credly_url">Credly URL</Label>
            <Input id="credly_url" value={form.credly_url} onChange={(e) => set('credly_url', e.target.value)} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="resume_url">Resume URL</Label>
            <div className="flex gap-2">
              <Input id="resume_url" value={form.resume_url} onChange={(e) => set('resume_url', e.target.value)} />
              <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-accent">
                {uploadingResume ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                <span className="hidden sm:inline">Upload</span>
                <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleResumeUpload} />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <Label htmlFor="open_to_work">Open to Work</Label>
              <p className="text-xs text-muted-foreground">Show the badge on your hero</p>
            </div>
            <Switch
              id="open_to_work"
              checked={form.open_to_work}
              onCheckedChange={(v) => set('open_to_work', v)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}