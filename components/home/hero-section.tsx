import Button from "@/components/ui/Button";

type HeroSectionProps = {
  headline?: string;
  subline?: string;
  ctaLabel?: string;
};

export function HeroSection({
  headline = "Where every brushstroke finds its audience.",
  subline = "Showcase your work, follow artists you admire, and grow inside a community built for creators.",
  ctaLabel = "Join the Community",
}: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden rounded-2xl bg-slate-900 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-br from-slate-900 via-slate-800 to-indigo-900"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center sm:py-28 lg:py-36">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {headline}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
          {subline}
        </p>
        <div className="mt-10">
          <Button
            variant="ghost"
            className="bg-white text-slate-900 hover:bg-slate-200"
          >
            {ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
