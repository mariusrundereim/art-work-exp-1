"use client";

import { Compass, Share2, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type JoiningStep = {
  icon: LucideIcon;
  heading: string;
  description: string;
};

const STEPS: JoiningStep[] = [
  {
    icon: Compass,
    heading: "Discover",
    description:
      "Browse curated artworks from emerging and established creators.",
  },
  {
    icon: Share2,
    heading: "Share",
    description:
      "Publish your portfolio in minutes and reach a growing audience.",
  },
  {
    icon: Users,
    heading: "Connect",
    description:
      "Follow artists, exchange feedback, and build lasting collaborations.",
  },
];

export function JoiningStepsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Three steps to get going
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          A simple path from first upload to a connected creative practice.
        </p>
      </div>

      <ol className="mt-12 grid gap-6 sm:grid-cols-3">
        {STEPS.map(({ icon: Icon, heading, description }, index) => (
          <li
            key={heading}
            className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="mt-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Step {index + 1}
            </span>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">
              {heading}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
