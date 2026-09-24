import React, { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Check, Loader2, Trash2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import { format } from 'date-fns';

export default function MessagesDialog({ open, onOpenChange }) {
  const { toast } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    try {
      const list = await base44.entities.ContactMessage.list('-date', 100);
      setMessages(list);
    } catch {
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) fetchMessages();
  }, [open, fetchMessages]);

  const markRead = async (m) => {
    setBusy(true);
    try {
      await base44.entities.ContactMessage.update(m.id, { read: true });
      setMessages((arr) => arr.map((x) => (x.id === m.id ? { ...x, read: true } : x)));
    } catch {
      toast({ title: 'Update failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (m) => {
    if (!window.confirm('Delete this message?')) return;
    setBusy(true);
    try {
      await base44.entities.ContactMessage.delete(m.id);
      setMessages((arr) => arr.filter((x) => x.id !== m.id));
    } catch {
      toast({ title: 'Delete failed', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Messages</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : messages.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">No messages yet.</p>
        ) : (
          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-lg border p-4 ${
                  m.read ? 'border-border bg-card' : 'border-primary/40 bg-primary/5'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">
                      {m.name}
                      {!m.read && (
                        <span className="ml-2 rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold uppercase text-primary-foreground">
                          New
                        </span>
                      )}
                    </p>
                    <a href={`mailto:${m.email}`} className="text-sm text-primary hover:underline">
                      {m.email}
                    </a>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {m.date ? format(new Date(m.date), 'MMM d, yyyy') : ''}
                  </span>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground">{m.message}</p>
                <div className="mt-3 flex gap-2">
                  {!m.read && (
                    <Button size="sm" variant="outline" onClick={() => markRead(m)} disabled={busy}>
                      <Check className="mr-1 h-3.5 w-3.5" /> Mark as read
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => remove(m)} disabled={busy}>
                    <Trash2 className="mr-1 h-3.5 w-3.5" /> Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}