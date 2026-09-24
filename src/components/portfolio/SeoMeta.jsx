import React, { useEffect } from 'react';
import { useEditMode } from './EditModeContext';

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoMeta() {
  const { profile } = useEditMode();
  const fullName = profile?.full_name || 'Taji Abdullah';
  const headline = profile?.headline || 'Security-Focused Software Engineer';
  const bio = profile?.bio || '';
  const firstSentence = (bio.split(/[.!?]/)[0] || '').trim();
  const description = (firstSentence || `${fullName} — ${headline}`).slice(0, 160);
  const avatar = profile?.avatar_image || '';

  useEffect(() => {
    const title = `${fullName} — ${headline}`;
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');
    if (avatar) upsertMeta('property', 'og:image', avatar);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    if (avatar) upsertMeta('name', 'twitter:image', avatar);
  }, [fullName, headline, description, avatar]);

  return null;
}