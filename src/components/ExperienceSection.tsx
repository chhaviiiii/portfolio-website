"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

const tabs = [
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "community", label: "Community" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const experiences = [
  {
    category: "community",
    role: "Student Leader",
    company: "Salesforce",
    date: "Dec 2026 to Present",
    current: true,
    detail:
      "Selected for the Salesforce Student Leader program, building hands-on Salesforce and AI skills and a student community at UBC. Working with campus clubs and student organizations to introduce peers to Salesforce and organize hands-on learning sessions.",
  },
  {
    category: "community",
    role: "Z Student Ambassador",
    company: "IBM",
    date: "Oct 2026 to Present",
    current: true,
    detail:
      "Selected for the IBM Z Student Ambassador program, building a student community around mainframe and enterprise computing at UBC. Planning campus events and Z Xplore sign-ups to introduce students to enterprise systems and the mainframe talent gap.",
  },
  {
    category: "community",
    role: "Campus Ambassador",
    company: "Adobe",
    date: "Sept 2026 to Present",
    current: true,
    detail:
      "Representing Adobe at UBC: designing Adobe Express assets (social graphics, a digital business card) for the campus community, and working with student organizations to plan Adobe Express workshops and design support for events.",
  },
  {
    category: "work",
    role: "AI / XAI Developer",
    company: "BC Cancer",
    date: "Aug 2026 to Present",
    current: true,
    detail:
      "Cancer Care Navigation Assistant, funded by the Canadian Cancer Society: a patient-partner portal with full-text search over a 951-page resource database, and explainable-AI methods so clinicians and patients can interpret model decisions.",
  },
  {
    category: "work",
    role: "Software Engineer Intern",
    company: "Mastercard",
    date: "May 2026 to Aug 2026",
    detail:
      "Decision Intelligence on the Decision Management Platform: transaction-processing services, and production fraud-detection pipelines on Docker, Terraform, and AWS, with dashboards for the engineering team.",
  },
  {
    category: "research",
    role: "Teaching Assistant",
    company: "UBC Computer Science & Cognitive Science",
    date: "Jan 2026 to Apr 2026",
    detail:
      "Graduate TA for Human-Centered AI (CPSC 532C/554C); undergraduate instruction and labs for COGS 300 and COGS 303.",
  },
  {
    category: "work",
    role: "Automation Engineer",
    company: "UBC Extended Learning",
    date: "Sept 2025 to Apr 2026",
    detail:
      "Automated CSV survey workflows into structured PDF reports (~70% less manual work). Google Apps Script integrations for reminders and notifications; technical support for course operations.",
  },
  {
    category: "work",
    role: "Web Designer",
    company: "UBC Michael Smith Laboratories",
    date: "July 2025 to Apr 2026",
    detail:
      "Graduate program site for Biochemistry and Molecular Biology / mass spectrometry training: user-focused IA, ongoing content and accessibility improvements.",
  },
  {
    category: "research",
    role: "Machine Learning Engineer",
    company: "BC Cancer",
    date: "June 2025 to Dec 2025",
    detail:
      "Concept mapping in implementation science: unsupervised models improved thematic pattern detection by about 40%, and an open-source MDS/clustering toolkit cut manual analysis time by about 50%.",
  },
  {
    category: "research",
    role: "Machine Learning Researcher",
    company: "UBC Department of Computer Science",
    date: "April 2025 to Aug 2025",
    detail:
      "Deep learning (VTNet) on eye-tracking data in TensorFlow/PyTorch, about a 25% gain in predictive accuracy. Slurm HPC sped training pipelines by about 30%.",
  },
  {
    category: "community",
    role: "Design Director",
    company: "UBC UX Hub",
    date: "April 2025 to Sept 2025",
    detail:
      "Led design initiatives, mentored juniors, aligned accessibility standards with research-backed UX practice across interdisciplinary teams.",
  },
  {
    category: "work",
    role: "Design Assistant",
    company: "UBC Extended Learning",
    date: "Sept 2024 to Apr 2025",
    detail:
      "Canvas LMS course builds with faculty, graphic design for materials, and coordination for accessible, engaging launches.",
  },
  {
    category: "work",
    role: "Software Engineer Intern",
    company: "TechyWeb Solutions",
    date: "Jan 2024 to Mar 2024",
    detail:
      "Python REST APIs, CI/CD, Agile delivery with Git/Jira; testing and performance-focused iteration.",
  },
];

function ExperienceItem({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const detailId = `experience-${exp.category}-${index}`;

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="border-t border-rule first:border-t-0"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailId}
        onClick={() => setOpen((o) => !o)}
        className="group -mx-2 block w-[calc(100%+1rem)] rounded-md border border-transparent px-2 py-8 text-left transition-[border-color,background-color,box-shadow] duration-200 ease-out hover:border-accent hover:bg-card hover:shadow-md sm:-mx-3 sm:w-[calc(100%+1.5rem)] sm:px-3"
      >
        <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-text-muted transition-colors duration-200 group-hover:text-accent">
          {exp.role}
        </span>
        <span className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="min-w-0 font-serif text-2xl font-semibold tracking-tight text-text transition-colors duration-200 group-hover:text-accent sm:text-3xl">
            {exp.company}
          </span>
          <span className="flex shrink-0 items-center gap-2 text-sm tabular-nums text-text-muted transition-colors duration-200 group-hover:text-accent">
            {"current" in exp && exp.current ? (
              <span className="rounded-full border border-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                Now
              </span>
            ) : null}
            {exp.date}
            <span
              aria-hidden
              className={`text-lg leading-none transition-transform duration-200 ${
                open ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </span>
        </span>
        <span
          id={detailId}
          className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${
            open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          }`}
        >
          <span className="overflow-hidden">
            <span className="block max-w-2xl pt-5 text-base leading-relaxed text-text-muted transition-colors duration-200 group-hover:text-text">
              {exp.detail}
            </span>
          </span>
        </span>
      </button>
    </motion.li>
  );
}

export default function ExperienceSection() {
  const [active, setActive] = useState<TabId>("work");

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = tabs.findIndex((t) => t.id === active);
    const next = tabs[(i + step + tabs.length) % tabs.length];
    setActive(next.id);
    document.getElementById(`experience-tab-${next.id}`)?.focus();
  };

  return (
    <section
      id="experience"
      className="scroll-mt-28 border-t border-rule bg-bg py-24 sm:py-32 lg:scroll-mt-32"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.h2
          id="experience-heading"
          {...fadeUp}
          className="font-serif text-4xl font-medium tracking-tight text-text sm:text-5xl"
        >
          Experience
        </motion.h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted">
          Roles across industry, research, and campus community. Select one to
          read more.
        </p>

        <div
          role="tablist"
          aria-labelledby="experience-heading"
          onKeyDown={onTabKeyDown}
          className="mt-10 flex gap-6 border-b border-rule sm:gap-10"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`experience-tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`experience-panel-${t.id}`}
              tabIndex={active === t.id ? 0 : -1}
              onClick={() => setActive(t.id)}
              className={`-mb-px border-b-2 pb-3 text-sm font-semibold uppercase tracking-[0.16em] transition-colors ${
                active === t.id
                  ? "border-accent text-accent"
                  : "border-transparent text-text-muted hover:text-text"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tabs.map((t) => (
          <ol
            key={t.id}
            role="tabpanel"
            id={`experience-panel-${t.id}`}
            aria-labelledby={`experience-tab-${t.id}`}
            hidden={active !== t.id}
            className="mt-4"
          >
            {experiences
              .filter((exp) => exp.category === t.id)
              .map((exp, i) => (
                <ExperienceItem
                  key={`${exp.company}-${exp.role}`}
                  exp={exp}
                  index={i}
                />
              ))}
          </ol>
        ))}
      </div>
    </section>
  );
}
