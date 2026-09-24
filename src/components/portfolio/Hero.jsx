import React, { useRef } from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { Image } from '@/components/ui/image';

const HERO_BG = 'https://media.base44.com/images/public/6ab468e93e16489770245782/2538bbb14_generated_dabdae19.jpg';

export default function Hero() {
  const bgRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!bgRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    bgRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.05)`;
  };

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
          <div className="lg:col-span-7">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Pivoting into Security Operations
            </p>
            <h1 className="text-balance font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Taji Abdullah
            </h1>
            <p className="mt-4 text-balance font-heading text-xl font-semibold text-foreground sm:text-2xl">
              Security-Focused Software Engineer
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              Security-focused software engineer with 15+ years of professional engineering
              experience and hands-on security operations practice built through a self-directed
              home lab — detection-as-code pipelines, MITRE ATT&CK-mapped threat research, and four
              industry certifications.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                View Projects
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary"
              >
                Get in touch
              </a>
            </div>

            <p className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              Location available on request
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-border bg-card/80 p-5 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] backdrop-blur dark:shadow-[0_4px_20px_-5px_rgba(0,0,0,0.4)]">
              <div className="mb-3 flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">engineer.config.ts</span>
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted-foreground">
{`const engineer = {
  name: "Taji Abdullah",
  role: "Security-Focused SWE",
  focus: [
    "Detection Engineering",
    "Threat Research",
    "SOC Operations",
  ],
  stack: ["Splunk", "Sigma", "Python", "Terraform"],
  certs: 4,
  experience: "15+ years",
  pivoting_to: "Security Operations",
};`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}