import Link from "next/link";
import { projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-full bg-[radial-gradient(1200px_circle_at_20%_10%,#dbeafe_0%,transparent_55%),radial-gradient(900px_circle_at_80%_20%,#fde68a_0%,transparent_45%),radial-gradient(800px_circle_at_60%_90%,#fbcfe8_0%,transparent_55%),linear-gradient(#f4f2ee,#f4f2ee)] text-ink-950">
        <main className="mx-auto w-full max-w-3xl px-6 py-20 sm:px-10 sm:py-28">
          <Link
            href="/"
            className="text-sm font-medium text-zinc-700 hover:text-zinc-950"
          >
            ← Back
          </Link>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">
            Project not found
          </h1>
        </main>
      </div>
    );
  }

  return (
    <main className="container">
      <Link href="/">← Back</Link>
      <section>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </section>
      <section>
        <h2>Notes</h2>
        <ul>
          {project.body.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
      <footer>© 2026 Rishika Barve</footer>
    </main>
  );
}

