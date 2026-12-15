import type { Metadata } from "next";
import Link from "next/link";
import { samsungRoutines } from "@/lib/data/samsung-routines";

import { OG_IMAGES } from "@/lib/seo";
const siteUrl = "https://frpboy.in";

export const metadata: Metadata = {
  title: "Samsung Routines",
  description:
    "20 Samsung Modes and Routines examples to copy on any Galaxy phone: battery savers, sleep and focus modes, driving, home and gaming automations. Step by step If and Then setup for One UI, no extra app needed.",
  alternates: { canonical: "/samsung-routines" },
  openGraph: {
    images: OG_IMAGES,
    type: "website",
    url: siteUrl + "/samsung-routines",
    title: "Samsung Routines — Rahul Muraleedharan",
    description:
      "Galaxy routines to copy: 20 Modes and Routines automations with the exact If trigger, Then actions and setup steps.",
  },
};

const howToSteps = [
  "Open Settings and tap Modes and Routines.",
  "Tap the Routines tab, then tap the + icon to create a new routine.",
  "Under If, tap Add condition and pick the trigger, for example a battery level, a time, a place or an app being opened.",
  "Under Then, tap Add action and add each action the routine should run, for example Do Not Disturb, Power saving or Dark mode.",
  "Tap Save, give the routine a name, pick an icon and a colour, then tap Done. The routine now runs by itself.",
];

export default function SamsungRoutinesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": siteUrl + "/samsung-routines#page",
    url: siteUrl + "/samsung-routines",
    name: "FRPBOY Samsung Routines",
    description:
      "Samsung Modes and Routines examples to copy on Galaxy phones, with If triggers, Then actions and step by step setup.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: samsungRoutines.map((routine, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: routine.title,
        url: siteUrl + "/samsung-routines/" + routine.id,
      })),
    },
  };

  return (
    <article className="mx-auto w-full max-w-6xl flex-1 px-6 py-16 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="font-mono text-[10px] uppercase tracking-wider text-white/45">
        <Link className="transition-colors hover:text-system-green" href="/">Portfolio</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-system-green">Samsung Routines</span>
      </nav>
      <header className="mt-7 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-system-green">Automate // Samsung Routines</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Samsung Routines</h1>
        <p className="mt-6 text-base leading-8 text-white/65">
          Twenty Galaxy routines to copy, built with Samsung Modes and Routines, the automation tool already
          inside your phone. Every routine is a simple rule: If something happens, Then the phone does the rest.
          If the battery drops below 30 percent, Then turn on Power saving. If you reach home, Then turn the sound
          back on. No extra app, no account, no cost.
        </p>
        <p className="mt-4 text-base leading-8 text-white/65">
          You will find the feature in Settings, then Modes and Routines, on phones running One UI 5 and later.
          On older Galaxy phones the same feature is called Bixby Routines. Pick any routine below for its exact
          If trigger, its Then actions and the full tap by tap setup.
        </p>
      </header>
      <section aria-label="Routine catalogue" className="mt-12 grid gap-4 md:grid-cols-2">
        {samsungRoutines.map((routine) => (
          <article key={routine.id} className="flex h-full flex-col border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-system-green/30 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-system-green">{routine.category}</p>
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/40">{routine.difficulty}</span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-white">
              <Link href={`/samsung-routines/${routine.id}`} className="transition-colors hover:text-system-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-system-green">{routine.title}</Link>
            </h2>
            <p className="mt-2 text-sm font-medium text-white/55">{routine.tagline}</p>
            <p className="mt-4 flex-1 text-sm leading-7 text-white/65">{routine.description}</p>
            <p className="mt-5 font-mono text-[9px] uppercase tracking-wider text-white/40">If: {routine.ifTrigger}</p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-white/40">Then: {routine.thenActions.length} actions</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-wider">
              <Link href={`/samsung-routines/${routine.id}`} className="text-system-green underline underline-offset-4">Copy this routine</Link>
            </div>
          </article>
        ))}
      </section>
      <section aria-label="How to add any routine" className="mt-16 border-t border-white/10 pt-10">
        <h2 className="text-2xl font-bold text-white">How to add any routine</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">
          Every routine on this page follows the same five steps. Only the trigger and the actions change.
        </p>
        <ol className="mt-7 space-y-4">
          {howToSteps.map((step, index) => (
            <li key={step} className="flex gap-4 border border-white/10 bg-white/[0.02] p-5">
              <span className="font-mono text-sm font-bold text-system-green">{index + 1}.</span>
              <p className="text-sm leading-7 text-white/70">{step}</p>
            </li>
          ))}
        </ol>
      </section>
      <section aria-label="Download routines with Routines+" className="mt-12 border border-system-green/30 bg-white/[0.02] p-6">
        <h2 className="text-2xl font-bold text-white">Download a routine with Routines+</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">
          Routine pages with a download offer a routine file and a QR code. To open them you need Samsung&apos;s free
          Routines+ module from the Galaxy Store. Stock Modes and Routines cannot import files.
        </p>
        <div className="mt-5 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-wider">
          <a href="https://galaxystore.samsung.com/detail/com.samsung.android.app.routineplus" className="border border-system-green/50 px-4 py-2 text-system-green transition-colors hover:bg-system-green/10">Get Routines+ on the Galaxy Store</a>
          <Link href="/samsung-routines/routines-plus" className="border border-white/15 px-4 py-2 text-white/65 transition-colors hover:text-system-green">Routines+ help: step by step</Link>
        </div>
      </section>
      <p className="mt-12 border-t border-white/10 pt-6 text-xs leading-6 text-white/40">
        Exact trigger and action names vary by Galaxy model and One UI version, and a few actions, like Keep phone
        unlocked, need a recent One UI version. If a name on your phone looks slightly different, it is the same
        feature. Each routine page notes the cases where a name or option changes.
      </p>
    </article>
  );
}
