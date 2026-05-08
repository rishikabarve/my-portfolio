import Link from "next/link";
import { courses } from "@/lib/content";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);

  if (!course) {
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
            Course not found
          </h1>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[radial-gradient(1200px_circle_at_20%_10%,#dbeafe_0%,transparent_55%),radial-gradient(900px_circle_at_80%_20%,#fde68a_0%,transparent_45%),radial-gradient(800px_circle_at_60%_90%,#fbcfe8_0%,transparent_55%),linear-gradient(#f4f2ee,#f4f2ee)] text-ink-950">
      <main className="mx-auto w-full max-w-3xl px-6 py-20 sm:px-10 sm:py-28">
        <Link
          href="/"
          className="text-sm font-medium text-zinc-700 hover:text-zinc-950"
        >
          ← Back
        </Link>

        <header className="mt-6 space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            {course.title}
          </h1>
          <p className="text-sm text-zinc-600">
            <span className="font-medium text-zinc-800">{course.tag}</span>{" "}
            / {course.term}
          </p>
        </header>

        <section className="mt-10 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">Overview</h2>
          <p className="text-zinc-700">{course.summary}</p>
        </section>

        <section className="mt-10 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">Topics</h2>
          <ul className="list-disc space-y-2 pl-5 text-zinc-700">
            {course.body.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <footer className="mt-14 text-sm text-zinc-500">
          © 2026 Rishika Barve
        </footer>
      </main>
    </div>
  );
}

