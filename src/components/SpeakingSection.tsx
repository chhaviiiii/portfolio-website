"use client";

import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

const talks = [
  {
    title: "Who gets a say in the AI that treats you?",
    event: "CAN-CWiC West 2026",
    summary:
      "What patients, doctors and researchers told us they want from AI in cancer care. The biggest near-term opportunity is AI that fits existing clinical workflows and reduces routine burden. Safeguards and governance matter too, but were rated harder to achieve.",
    stats: [
      { value: "48", label: "workshop participants" },
      { value: "265", label: "statements collected" },
      { value: "2", label: "themes on the concept map" },
    ],
  },
];

export default function SpeakingSection() {
  return (
    <section
      id="speaking"
      className="scroll-mt-28 border-t border-rule bg-bg py-24 sm:py-32 lg:scroll-mt-32"
      aria-labelledby="speaking-heading"
    >
      <div className="mx-auto max-w-3xl px-5 max-sm:pr-[5.5rem] sm:px-8 lg:px-10">
        <motion.h2
          id="speaking-heading"
          {...fadeUp}
          className="font-serif text-4xl font-medium tracking-tight text-text sm:text-5xl"
        >
          Speaking
        </motion.h2>

        <div className="mt-14 space-y-16">
          {talks.map((talk) => (
            <motion.article
              key={talk.title}
              {...fadeUp}
              className="border-l-2 border-accent pl-6 sm:pl-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
                {talk.event}
              </p>
              <h3 className="mt-4 font-serif text-2xl font-normal leading-snug tracking-tight text-text sm:text-3xl">
                {talk.title}
              </h3>
              <p className="mt-6 text-base leading-[1.75] text-text-muted sm:text-lg">
                {talk.summary}
              </p>
              <dl className="mt-10 grid gap-6 sm:grid-cols-3">
                {talk.stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-sm text-text-muted">{s.label}</dt>
                    <dd className="font-serif text-4xl tabular-nums text-accent">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href="#publications"
                className="mt-10 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                Read the paper behind this talk
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
