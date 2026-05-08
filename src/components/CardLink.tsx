import Link from "next/link";
import type { ReactNode } from "react";

export function CardLink({
  href,
  title,
  meta,
  description,
  cta = "Explore now →",
}: {
  href: string;
  title: string;
  meta?: ReactNode;
  description?: ReactNode;
  cta?: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-black/10 bg-white/55 px-5 py-4 shadow-soft backdrop-blur transition-all duration-300 ease-out-smooth hover:-translate-y-0.5 hover:bg-white/75"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-semibold tracking-tight">{title}</h3>
          {meta ? (
            <div className="text-sm text-zinc-600">{meta}</div>
          ) : null}
          {description ? (
            <div className="text-sm text-zinc-600">{description}</div>
          ) : null}
        </div>
        <span className="shrink-0 text-sm font-medium text-zinc-700 transition-transform duration-300 ease-out-smooth group-hover:translate-x-1">
          {cta}
        </span>
      </div>
    </Link>
  );
}

