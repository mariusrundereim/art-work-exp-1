import { ArtistInterviewSection } from "@/components/home/artist-interview-section";
import { HeroSection } from "@/components/home/hero-section";
import { JoiningStepsSection } from "@/components/home/joining-steps-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-16">
        <HeroSection />
        <JoiningStepsSection />
        <ArtistInterviewSection />
      </div>
    </main>
  );
}
