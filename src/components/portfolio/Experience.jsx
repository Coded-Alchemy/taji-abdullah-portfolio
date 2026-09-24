import React from 'react';
import Reveal from './Reveal';

const EXPERIENCE = [
  {
    company: 'Music360',
    role: 'Senior Software Developer (Mobile Applications)',
    dates: 'Jan 2024 – Aug 2024',
    bullets: [
      'Led development of secure mobile applications, including authentication systems and protected data storage, reducing security exposure through proactive review.',
      'Investigated and resolved technical issues through structured root-cause analysis, documenting findings for cross-functional teams.',
    ],
  },
  {
    company: 'MORSE Corp',
    role: 'Software Engineering Team Lead',
    dates: 'Feb 2020 – Sep 2023',
    bullets: [
      'Led R&D engineering projects for Department of Defense clients, aligning system design with threat models and data-protection requirements.',
      'Investigated system failures and outages using structured, incident-response-style troubleshooting; built logging and auditing features that supported security investigations.',
      'Coordinated across engineering and stakeholder teams to communicate technical risk and requirements clearly.',
    ],
  },
  {
    company: 'Wellframe',
    role: 'Software Development Team Lead',
    dates: 'Jul 2018 – Jan 2020',
    bullets: [
      'Directed migration to a more secure programming language (Kotlin), reducing legacy security risk; built HIPAA-compliant secure video-chat features.',
      'Managed CI/CD pipelines with automated verification gates prior to release, reducing the risk of faulty deployments.',
    ],
  },
  {
    company: 'LevelUp',
    role: 'Software Developer (Mobile Applications)',
    dates: 'Nov 2017 – Jun 2018',
    bullets: [
      'Conducted detailed testing and troubleshooting to identify misuse patterns and built secure API integrations following industry best practices.',
    ],
  },
];

const EARLIER = [
  'Addon Technologies Inc. — Software Developer (2012–2017): Led mobile application development with real-time data sync; collaborated using Git and Agile workflows.',
  'Shaking Earth Digital, LLC — Software Developer (2012): Built mobile applications with a focus on performance monitoring and user data protection.',
  'Deloitte — Software Developer (2011): Built business software applications using Java, with a focus on reliability and quality assurance.',
  'Gaudenzia, Inc. — House Manager (2007–2011): Managed daily operations of a residential facility, including urgent incident response and conflict resolution.',
];

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">02 / Experience</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Professional History
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            15+ years of engineering leadership across mobile, defense, and healthcare — with a
            consistent thread of security, root-cause analysis, and reliable delivery.
          </p>
        </div>
        </Reveal>

        <div className="relative border-l border-border/70 pl-6 sm:pl-8">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.08}>
            <article className="relative mb-12 last:mb-0">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background sm:-left-[37px]" />
              <p className="font-mono text-xs text-primary">{job.dates}</p>
              <h3 className="mt-1.5 font-heading text-lg font-semibold">{job.company}</h3>
              <p className="text-sm font-medium text-muted-foreground">{job.role}</p>
              <ul className="mt-3 space-y-2">
                {job.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
        <div className="mt-12 rounded-2xl border border-border bg-card p-6">
          <h3 className="font-mono text-xs uppercase tracking-widest text-primary">
            Earlier Experience
          </h3>
          <ul className="mt-4 space-y-3">
            {EARLIER.map((e, i) => (
              <li key={i} className="text-sm leading-relaxed text-muted-foreground">
                {e}
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </div>
    </section>
  );
}