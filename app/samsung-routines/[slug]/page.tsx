import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { samsungRoutines } from "@/lib/data/samsung-routines";
import RoutineShare from "@/components/RoutineShare";

import { OG_IMAGES } from "@/lib/seo";
const siteUrl = "https://frpboy.in";
type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return samsungRoutines.map((routine) => ({ slug: routine.id }));
}

function findRoutine(slug: string) {
  return samsungRoutines.find((routine) => routine.id === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const routine = findRoutine(slug);
  if (!routine) return { title: "Routine not found" };
  const url = siteUrl + "/samsung-routines/" + routine.id;
  return {
    title: routine.title + " — Samsung Routines",
    description: routine.description,
    alternates: { canonical: "/samsung-routines/" + routine.id },
    openGraph: {
    images: OG_IMAGES,
      type: "website",
      url,
      title: routine.title + " — Rahul Muraleedharan",
      description: routine.description,
    },
  };
}

export default async function SamsungRoutineDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const routine = findRoutine(slug);
  if (!routine) notFound();

  const pageUrl = siteUrl + "/samsung-routines/" + routine.id;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": pageUrl + "#howto",
    name: routine.title,
    description: routine.description,
    url: pageUrl,
    step: routine.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: "Step " + (index + 1),
      text: step,
    })),
  };
  const sameCategory = samsungRoutines.filter((other) => other.id !== routine.id && other.category === routine.category);
  const otherRoutines = samsungRoutines.filter((other) => other.id !== routine.id && other.category !== routine.category);
  const moreRoutines = [...sameCategory, ...otherRoutines].slice(0, 3);

  return (
    <article className="mx-auto w-full max-w-4xl flex-1 px-6 py-16 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="font-mono text-[10px] uppercase tracking-wider text-white/45">
        <Link href="/" className="transition-colors hover:text-system-green">Portfolio</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/samsung-routines" className="transition-colors hover:text-system-green">Samsung Routines</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-system-green">{routine.title}</span>
      </nav>
      <header className="mt-8 border-b border-white/10 pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em]">
          <span className="text-system-green">{routine.category}</span>
          <span className="text-white/25">/</span>
          <span className="text-white/45">{routine.difficulty}</span>
        </div>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">{routine.title}</h1>
        <p className="mt-4 text-lg text-white/55">{routine.tagline}</p>
        <p className="mt-6 max-w-3xl text-base leading-8 text-white/70">{routine.description}</p>
      </header>

      <section aria-label="If and Then" className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="border border-system-green/30 bg-white/[0.02] p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-system-green">If</p>
          <p className="mt-3 text-base font-bold leading-7 text-white">{routine.ifTrigger}</p>
        </div>
        <div className="border border-white/10 bg-white/[0.02] p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-system-green">Then</p>
          <ul className="mt-3 space-y-2">
            {routine.thenActions.map((action) => (
              <li key={action} className="text-sm leading-6 text-white/75">{action}</li>
            ))}
          </ul>
        </div>
      </section>

      <RoutineShare id={routine.id} />

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="text-xl font-bold text-white">Set it up</h2>
          <ol className="mt-5 space-y-4">
            {routine.steps.map((step, index) => (
              <li key={step} className="flex gap-4 border border-white/10 bg-white/[0.02] p-5">
                <span className="font-mono text-sm font-bold text-system-green">{index + 1}.</span>
                <p className="text-sm leading-7 text-white/70">{step}</p>
              </li>
            ))}
          </ol>
        </section>
        {routine.note ? (
          <section aria-label="Good to know" className="border border-white/10 bg-white/[0.02] p-6">
            <h2 className="text-xl font-bold text-white">Good to know</h2>
            <p className="mt-3 leading-8 text-white/65">{routine.note}</p>
          </section>
        ) : null}
      </div>

      <section aria-label="More routines" className="mt-12 border-t border-white/10 pt-7">
        <h2 className="text-xl font-bold text-white">More routines</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {moreRoutines.map((other) => (
            <li key={other.id} className="border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-system-green/30">
              <Link href={`/samsung-routines/${other.id}`} className="text-base font-bold text-white transition-colors hover:text-system-green">{other.title}</Link>
              <p className="mt-2 text-sm leading-6 text-white/55">{other.tagline}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-5 font-mono text-[10px] uppercase tracking-wider">
          <Link href="/samsung-routines" className="text-system-green underline underline-offset-4">All Samsung routines</Link>
        </div>
      </section>
    </article>
  );
}
