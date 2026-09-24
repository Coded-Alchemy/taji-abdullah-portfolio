import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Image } from '@/components/ui/image';

const PROJECTS = [
  {
    spec: 'HOME_LAB · 01',
    title: 'Detection-as-Code Pipeline',
    description:
      'Designed and deployed a detection-as-code pipeline: a nine-stage GitHub Actions workflow that converts Sigma detection rules to Splunk SPL and deploys them via Terraform to Splunk Enterprise Security — debugging silently-swallowed conversion failures, Terraform state-lock permission errors, and provider errors.',
    stack: ['Sigma', 'Splunk SPL', 'GitHub Actions', 'Terraform', 'Splunk ES'],
    image:
      'https://media.base44.com/images/public/6ab468e93e16489770245782/c8e65ab64_generated_f74c2e6a.jpg',
  },
  {
    spec: 'HOME_LAB · 02',
    title: 'MITRE ATT&CK Threat Research',
    description:
      'Mapped real-world attacker tradecraft — including image-based phishing delivery — to MITRE ATT&CK technique identifiers (T1566, T1598) to study detection and response strategies.',
    stack: ['MITRE ATT&CK', 'Threat Research', 'Detection Engineering'],
    image:
      'https://media.base44.com/images/public/6ab468e93e16489770245782/abaae6db5_generated_9f0f07e4.jpg',
  },
  {
    spec: 'HOME_LAB · 03',
    title: 'Splunk Lab Environment',
    description:
      'Built and operated a Splunk lab environment, including Universal Forwarders, a Deployment Server, and SPL queries for monitoring index throughput and system health.',
    stack: ['Splunk', 'Universal Forwarders', 'Deployment Server', 'SPL'],
    image:
      'https://media.base44.com/images/public/6ab468e93e16489770245782/3a9239ddc_generated_5f9e694d.jpg',
  },
  {
    spec: 'HOME_LAB · 04',
    title: 'Network & Identity Defense',
    description:
      'Diagnosed and resolved a DNS-hijacking issue and a VPN connectivity conflict on a home network, tracing both to root cause through protocol- and port-level analysis (port 53, LAN routing). Troubleshot Active Directory Group Policy issues (OU linking, security filtering, loopback processing) in a domain lab.',
    stack: ['DNS', 'VPN', 'Active Directory', 'Group Policy', 'TCP/IP'],
    image:
      'https://media.base44.com/images/public/6ab468e93e16489770245782/130cf8108_generated_image.png',
  },
];

const PORTFOLIO_URL = 'https://coded-alchemy.github.io';

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">03 / Projects</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            The Lab — Proof of Work
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            A self-directed security home lab that mirrors a real SOC — detection engineering,
            threat research, and hands-on infrastructure troubleshooting.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <article
              key={p.spec}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_-8px_rgba(37,99,235,0.18)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fittingType="fill"
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-background/95 to-transparent p-4 transition-transform duration-300 group-hover:translate-y-0">
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-border bg-card/80 px-2 py-0.5 font-mono text-[11px] text-muted-foreground backdrop-blur"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5">
                <p className="font-mono text-xs text-primary">{p.spec}</p>
                <h3 className="mt-1.5 font-heading text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  aria-label={`Read more about ${p.title}`}
                >
                  <ExternalLink className="h-4 w-4" /> Read more
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}