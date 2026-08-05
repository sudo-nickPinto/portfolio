import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description: "Nicholas Pinto's resume.",
};

export default function ResumePage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Resume</h1>
      <p className="text-foreground/70">Full resume (PDF + HTML) lands in Phase 4.</p>
    </div>
  );
}
