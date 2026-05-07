"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import artists from "@/lib/interview/artists.json";

type Artist = {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  question: string;
  answer: string;
};

type ArtistInterviewSectionProps = {
  items?: Artist[];
};

export function ArtistInterviewSection({
  items = artists as Artist[],
}: ArtistInterviewSectionProps) {
  const [index, setIndex] = useState(0);
  const total = items.length;

  if (total === 0) return null;

  const current = items[index];

  function goPrev() {
    setIndex((i) => (i - 1 + total) % total);
  }

  function goNext() {
    setIndex((i) => (i + 1) % total);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Artist interviews
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Short conversations with the people shaping the community.
        </p>
      </div>

      <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <article aria-live="polite" className="grid gap-0 md:grid-cols-2">
          <div className="aspect-4/3 w-full overflow-hidden bg-slate-100 md:aspect-auto md:h-full">
            <Image
              src={current.imageUrl}
              alt={`Portrait of ${current.name}`}
              className="h-full w-full object-cover"
              width={200}
              height={200}
              loading="lazy"
            />
          </div>

          <div className="flex flex-col justify-between gap-8 p-8 sm:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {current.role}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
                {current.name}
              </h3>
              <p className="mt-6 text-sm font-medium text-slate-500">
                Q. {current.question}
              </p>
              <p className="mt-3 text-base leading-7 text-slate-700">
                {current.answer}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">
                {index + 1} / {total}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={goPrev}
                  aria-label="Previous artist"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </Button>
                <Button
                  variant="ghost"
                  onClick={goNext}
                  aria-label="Next artist"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
