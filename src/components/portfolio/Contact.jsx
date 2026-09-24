import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, Copy, Check, Send, Loader2, Inbox } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useEditMode } from './EditModeContext';
import { useToast } from '@/components/ui/use-toast';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import MessagesDialog from './MessagesDialog';
import Reveal from './Reveal';

const isPlaceholder = (v) => !v || v.startsWith('[');

export default function Contact() {
  const { profile, isOwner, editMode } = useEditMode();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const email = profile?.email || '';
  const linkedin = profile?.linkedin_url;
  const github = profile?.github_url;
  const openToWork = profile?.open_to_work;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    if (!isOwner) return;
    const load = async () => {
      try {
        const list = await base44.entities.ContactMessage.filter({ read: false });
        setUnreadCount(list.length);
      } catch {
        /* ignore */
      }
    };
    load();
  }, [isOwner, messagesOpen]);

  const copyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: 'Copy failed', variant: 'destructive' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitting(true);
    try {
      await base44.entities.ContactMessage.create({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        date: new Date().toISOString(),
        read: false,
      });
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    } catch {
      toast({ title: 'Something went wrong', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
        <div className="mb-12 flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">06 / Contact</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Get In Touch
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              {openToWork
                ? 'Available for new opportunities — open to security analyst roles, collaborations, and conversations.'
                : 'Not currently accepting new roles, but happy to connect and collaborate.'}
            </p>
          </div>
          {isOwner && editMode && (
            <button
              onClick={() => setMessagesOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-accent"
            >
              <Inbox className="h-4 w-4" />
              Messages
              {unreadCount > 0 && (
                <span className="ml-1 rounded-full bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
                  {unreadCount}
                </span>
              )}
            </button>
          )}
        </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal delay={0.05} className="h-full">
          <div className="flex flex-col gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</p>
              <button
                onClick={copyEmail}
                className="mt-2 inline-flex items-center gap-2 text-lg font-medium transition-colors hover:text-primary"
              >
                <Mail className="h-5 w-5 text-primary" />
                {email || '—'}
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
              {copied && <p className="mt-1 text-xs text-emerald-500">Copied to clipboard</p>}
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Social</p>
              <div className="mt-2 flex gap-3">
                {!isPlaceholder(linkedin) && (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {!isPlaceholder(github) && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
          </Reveal>

          <Reveal delay={0.12} className="h-full">
          <div>
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold">Message sent</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thanks for reaching out — I'll get back to you soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm font-medium text-primary hover:underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="c_name">Name</Label>
                    <Input
                      id="c_name"
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="c_email">Email</Label>
                    <Input
                      id="c_email"
                      type="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="c_message">Message</Label>
                    <Textarea
                      id="c_message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                      required
                      disabled={submitting}
                    />
                  </div>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="mr-2 h-4 w-4" />
                    )}
                    Send Message
                  </Button>
                </div>
              </form>
            )}
          </div>
          </Reveal>
        </div>
      </div>

      <MessagesDialog open={messagesOpen} onOpenChange={setMessagesOpen} />
    </section>
  );
}