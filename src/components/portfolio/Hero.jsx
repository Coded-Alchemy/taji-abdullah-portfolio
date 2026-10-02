import React, { useRef, useState } from 'react';
import { MapPin, ArrowDown, Download, Linkedin, Github, Award, Pencil } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { safeUrl } from '@/lib/safeUrl';
import { useEditMode } from './EditModeContext';
import EditProfileDialog from './EditProfileDialog';
import Reveal from './Reveal';

const HERO_BG = 'https://media.base44.com/images/public/6ab468e93e16489770245782/2538bbb14_generated_dabdae19.jpg';

const isPlaceholder = (v) => !v || v.startsWith('[');

export default function Hero() {
  const { profile, isOwner, editMode } = useEditMode();
  const [editOpen, setEditOpen] = useState(false);
  const bgRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!bgRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    bgRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.05)`;
  };

  const fullName = profile?.full_name || '';
  const headline = profile?.headline || '';
  const location = profile?.location || '';
  const openToWork = profile?.open_to_work ?? false;
  const resumeUrl = profile?.resume_url || '';
  const hasResume = !isPlaceholder(resumeUrl);
  const avatar = profile?.avatar_image || '';
  const hasAvatar = !isPlaceholder(avatar);
  const linkedin = profile?.linkedin_url || '';
  const github = profile?.github_url || '';
  const credly = profile?.credly_url || '';

  const socials = [
    { url: linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { url: github, Icon: Github, label: 'GitHub' },
    { url: credly, Icon: Award, label: 'Credly' },
  ].filter((s) => s.url);

  const initials = fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[92vh] items-center overflow-hidden"
    >
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
        aria-hidden="true"
      >
        <Image
          src={HERO_BG}
          alt=""
          fittingType="fill"
          className="h-full w-full opacity-[0.18] dark:opacity-[0.28]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 py-[clamp(4rem,10vh,8rem)] sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" y={32}>
            {openToWork && (
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-600 dark:text-green-400">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                Open to Work
              </span>
            )}

            {fullName && (
              <h1 className="text-balance font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                {fullName}
              </h1>
            )}
            {headline && (
              <p className="mt-4 text-balance font-heading text-xl font-semibold text-foreground sm:text-2xl">
                {headline}
              </p>
            )}

            {!isPlaceholder(location) && (
              <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {location}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                View My Work
                <ArrowDown className="h-4 w-4" />
              </a>
              {hasResume ? (
                <a
                  href={safeUrl(resumeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary"
                >
                  Download Resume
                  <Download className="h-4 w-4" />
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-border px-5 py-2.5 text-sm font-medium text-muted-foreground"
                  title="Add a resume URL to enable this button"
                >
                  Download Resume
                  <Download className="h-4 w-4" />
                </span>
              )}
            </div>

            {socials.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {socials.map(({ url, Icon, label }) => (
                  <a
                    key={label}
                    href={safeUrl(url)}
                    target={url.startsWith('http') ? '_blank' : undefined}
                    rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}

            {isOwner && editMode && (
              <button
                onClick={() => setEditOpen(true)}
                className="mt-8 inline-flex items-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit Profile
              </button>
            )}
          </Reveal>

          <div className="flex justify-center lg:col-span-5">
            <div className="relative h-56 w-56 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl" />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-border bg-card shadow-xl">
                {hasAvatar ? (
                  <Image src={avatar} alt={fullName} fittingType="fill" className="h-full w-full" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-muted-foreground">
                    {initials}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <EditProfileDialog open={editOpen} onOpenChange={setEditOpen} />
    </section>
  );
}