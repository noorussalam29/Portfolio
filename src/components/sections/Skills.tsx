"use client";

import SectionHeading from "@/components/ui/SectionHeading";

type Skill = { name: string };

const skillGroups: { category: string; items: Skill[] }[] = [
  {
    category: "Frontend",
    items: [
      { name: "React.js" },
      { name: "Next.js (App Router)" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    category: "State Management",
    items: [
      { name: "Zustand" },
      { name: "TanStack Query" },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      { name: "Next.js API Routes" },
      { name: "REST API Design" },
      { name: "Zod" },
    ],
  },
  {
    category: "Authentication & Security",
    items: [
      { name: "NextAuth.js" },
      { name: "JWT" },
      { name: "Input Validation" },
      { name: "XSS Protection" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB" },
      { name: "Mongoose" },
    ],
  },
  {
    category: "Tools & Deployment",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "SourceTree" },
      { name: "Vercel" },
      { name: "Cloudflare" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-white pt-8 pb-8 text-slate-950 sm:pt-12 sm:pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-left">
        <SectionHeading
          eyebrow="Skills"
          align="left"
          title="Core frontend stack."
          description="Technologies and development practices I use to build modern, reliable web applications."
        />

        <div className="mt-8 max-w-7xl space-y-8">
          {skillGroups.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-600">
                {group.category}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span 
                    key={skill.name} 
                    className="inline-flex items-center rounded-lg bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 border border-slate-200/50 hover:bg-slate-100/80 transition-colors duration-150"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}