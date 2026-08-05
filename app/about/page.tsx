import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Background, current focus, and how to reach Nicholas Pinto.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">About</h1>
      <p className="text-foreground/70">Full bio lands in Phase 4.</p>
    </div>
  );
}
