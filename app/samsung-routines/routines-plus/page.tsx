import type { Metadata } from "next";
import Link from "next/link";

import { OG_IMAGES } from "@/lib/seo";
const siteUrl = "https://frpboy.in";
const GALAXY_STORE_URL = "https://galaxystore.samsung.com/detail/com.samsung.android.app.routineplus";

export const metadata: Metadata = {
  title: "Routines+ help: install it and import Samsung routines",
  description:
    "How to install Routines+ from the Galaxy Store and use it to import a Samsung routine from a downloaded file or a QR code.",
  alternates: { canonical: "/samsung-routines/routines-plus" },
  openGraph: {
    images: OG_IMAGES,
    type: "website",
    url: siteUrl + "/samsung-routines/routines-plus",
    title: "Routines+ help — Rahul Muraleedharan",
    description: "Install Routines+ and import a routine from a file or QR code.",
  },
};

const install = [
  "Open the Galaxy Store on your Samsung phone and search for Routines+ or tap the Get Routines+ button on this page from your phone.",
  "Tap Install. Routines+ is a Good Lock module. If the Galaxy Store asks you to install Good Lock first, do that, then install Routines+.",
  "Open Settings, then Modes and Routines, and confirm the app opens. Routines+ adds extra options inside Modes and Routines and can import and export routines.",
];
const fromFile = [
  "On a routine page on frpboy.in, tap Download routine file.",
  "Open the downloaded .json file from your Downloads folder or the browser's download notification.",
  "When Android asks Open with, choose Routines+. Tap Just once the first time.",
  "Routines+ shows the routine. Check the If and Then parts, then confirm to add it to Modes and Routines.",
  "Open Settings, Modes and Routines, Routines and make sure the new routine is switched on.",
];
const fromQr = [
  "Open the routine page on a computer or another screen so the QR code is visible.",
  "On your Galaxy phone, scan the QR code with the Camera app or a QR scanner and open the routineplus link with Routines+. This is the same format Samsung's own Share via QR code screen uses. If your phone does not offer Routines+, use the file download instead.",
  "Routines+ reads the routine and shows it. If nothing opens, use the file download instead.",
  "Confirm to add it, then switch it on in Modes and Routines.",
];
const trouble = [
  "No Open with Routines+ choice: install Routines+ first, then open the file again from your Downloads folder.",
  "The file opens as text: long press it and choose Open with, then pick Routines+.",
  "Some actions ask for a permission, an app or a place after import. That is normal: pick your own app, Wi-Fi network or location inside the routine.",
  "The routine does not run: open Modes and Routines and check the switch next to it is on, and that battery optimisation is not blocking the apps it uses.",
  "A condition or action shows as unavailable: it may not exist on your model. Edit the routine and remove or replace that part.",
];

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="mt-5 space-y-4">
      {items.map((step, index) => (
        <li key={step} className="flex gap-4 border border-white/10 bg-white/[0.02] p-5">
          <span className="font-mono text-sm font-bold text-system-green">{index + 1}.</span>
          <p className="text-sm leading-7 text-white/70">{step}</p>
        </li>
      ))}
    </ol>
  );
}

export default function RoutinesPlusHelpPage() {
  return (
    <article className="mx-auto w-full max-w-4xl flex-1 px-6 py-16 sm:py-24">
      <nav aria-label="Breadcrumb" className="font-mono text-[10px] uppercase tracking-wider text-white/45">
        <Link href="/" className="transition-colors hover:text-system-green">Portfolio</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/samsung-routines" className="transition-colors hover:text-system-green">Samsung Routines</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-system-green">Routines+ help</span>
      </nav>
      <header className="mt-8 border-b border-white/10 pb-8">
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">Routines+ help</h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-white/70">
          Routines+ is Samsung&apos;s own Good Lock module for Modes and Routines. Stock Modes and Routines cannot open a
          routine file, Routines+ can. Use it to add a routine from a downloaded file or a QR code in a few taps.
        </p>
        <a href={GALAXY_STORE_URL} className="mt-6 inline-block border border-system-green/50 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-system-green transition-colors hover:bg-system-green/10">Get Routines+ on the Galaxy Store</a>
      </header>
      <section className="mt-10"><h2 className="text-xl font-bold text-white">1. Install Routines+</h2><Steps items={install} /></section>
      <section className="mt-10"><h2 className="text-xl font-bold text-white">2. Add a routine from a file</h2><Steps items={fromFile} /></section>
      <section className="mt-10"><h2 className="text-xl font-bold text-white">3. Add a routine from a QR code</h2><Steps items={fromQr} /></section>
      <section className="mt-10">
        <h2 className="text-xl font-bold text-white">Troubleshooting</h2>
        <ul className="mt-5 space-y-3">
          {trouble.map((t) => (<li key={t} className="border border-white/10 bg-white/[0.02] p-4 text-sm leading-7 text-white/70">{t}</li>))}
        </ul>
      </section>
      <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-white/40">
        Routines+ is a Samsung Good Lock module. This site is not affiliated with Samsung. Menu names can differ slightly between phones.
      </p>
    </article>
  );
}
