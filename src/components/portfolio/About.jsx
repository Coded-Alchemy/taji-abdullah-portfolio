import React from 'react';

const STATS = [
  { value: '15+', label: 'Years engineering' },
  { value: '4', label: 'Industry certifications' },
  { value: '5+', label: 'Home-lab projects' },
];

export default function About() {
  return (
    <section id="about" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">01 / About</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              The Technical Architect
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Security-focused software engineer with 15+ years of professional engineering
                experience and hands-on security operations practice built through a self-directed
                home lab — including a production-style detection-as-code pipeline, MITRE
                ATT&CK-mapped threat research, and four industry certifications. Skilled at
                investigating technical issues to root cause, triaging problems methodically,
                automating repetitive workflows, and documenting findings clearly for both
                technical and non-technical audiences.
              </p>
              <p>
                Over a 15+ year career spanning mobile, defense R&amp;D, and healthcare, I've led
                engineering teams, shipped secure systems, and driven structured root-cause
                investigations. Today I'm channeling that engineering rigor into full-time security
                operations — running a home lab that mirrors a real SOC and continuously expanding
                my detection and response toolkit.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border/60 pt-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-heading text-3xl font-bold text-foreground">{s.value}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}