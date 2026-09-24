import React from 'react';

const SKILL_GROUPS = [
  {
    category: 'SIEM & Detection',
    items: ['Splunk', 'Elastic Stack', 'Sigma detection rules', 'Sysmon', 'Atomic Red Team', 'MITRE ATT&CK'],
  },
  {
    category: 'Automation & Scripting',
    items: ['Python', 'Bash', 'Terraform', 'GitHub Actions (CI/CD)'],
  },
  {
    category: 'Identity & Systems',
    items: ['Active Directory / Group Policy', 'Windows administration', 'Endpoint troubleshooting'],
  },
  {
    category: 'Networking',
    items: ['TCP/IP', 'DNS', 'VPN configuration', 'Network architecture', 'Port-level troubleshooting'],
  },
  {
    category: 'Documentation & Collaboration',
    items: ['Incident write-ups', 'Root-cause analysis', 'Cross-team communication', 'Git version control'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border/60 py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">04 / Skills</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            The Engine Room
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Grouped by category — the toolkit behind detection engineering and security operations.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="bg-card p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-primary">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-background/50 px-2.5 py-1 text-sm font-medium text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}