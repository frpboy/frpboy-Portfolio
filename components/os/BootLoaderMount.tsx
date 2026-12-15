"use client";

import dynamic from "next/dynamic";

// next/dynamic with ssr:false is only allowed inside a client component, so the
// server layout renders this thin wrapper and the overlay's JavaScript (and its
// animation library) arrives after the page has painted.
const SystemLoader = dynamic(() => import("./SystemLoader"), { ssr: false });

export default function BootLoaderMount() {
  return <SystemLoader />;
}
