import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAbout } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "About",
  description: "Background, current focus, and how to reach Nicholas Pinto.",
};

export default function AboutPage() {
  const about = getAbout();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">About</h1>

      <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-foreground/70">
        <div className="flex gap-2">
          <dt className="font-medium text-foreground">Location</dt>
          <dd>{about.location}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium text-foreground">Timezone</dt>
          <dd>{about.timezone}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium text-foreground">Looking for</dt>
          <dd>{about.lookingFor}</dd>
        </div>
      </dl>

      <Separator />

      {about.photos.length > 0 ? (
        <div className="flex flex-wrap gap-4">
          {about.photos.map((photo) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className="h-40 w-40 rounded-lg object-cover ring-1 ring-foreground/10"
            />
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-lg border border-dashed border-foreground/20 p-4 text-sm text-foreground/60">
          <Badge variant="outline">Coming soon</Badge>
          <span>Photos aren&apos;t up yet — this slot will hold a couple once they are.</span>
        </div>
      )}

      <article className="prose prose-neutral dark:prose-invert max-w-none prose-a:text-brand">
        <MDXRemote source={about.body} />
      </article>

      <Separator />

      <div className="flex flex-col gap-2">
        <h2 className="text-sm font-medium text-foreground">GitHub activity</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ghchart.rshah.org/2563eb/${about.githubUsername}`}
          alt={`${about.githubUsername}'s GitHub contribution graph`}
          width={800}
          height={128}
          className="w-full max-w-full"
        />
      </div>
    </div>
  );
}
