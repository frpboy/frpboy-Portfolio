import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-24 sm:px-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-system-green">Error / 404</p>
      <h1 className="mt-4 text-5xl font-black uppercase tracking-tight text-white sm:text-7xl">
        Signal lost<span className="text-system-green">.</span>
      </h1>
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
        This path does not resolve to anything on the site. The page may have moved, or the link that brought you here may be out of date.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center border border-system-green/40 bg-system-green/[0.08] px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-system-green transition-colors hover:bg-system-green/15"
        >
          Return home
        </Link>
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center justify-center border border-white/15 px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-white/30 hover:text-white"
        >
          Projects
        </Link>
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center justify-center border border-white/15 px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-white/30 hover:text-white"
        >
          Blog
        </Link>
      </div>
      <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
        If you followed a link from somewhere, the source is worth telling me about.
      </p>
    </section>
  );
}
