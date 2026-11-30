import Link from "next/link";
import { samsungRoutineExports } from "@/lib/data/samsung-routine-exports";
import { routineQrSvg, routineShareLink } from "@/lib/samsung-routine-share";

export default async function RoutineShare({ id }: { id: string }) {
  const routine = samsungRoutineExports[id];
  if (!routine) return null;
  const svg = await routineQrSvg(routine);
  const qr = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  return (
    <section aria-label="Download or scan this routine" className="mt-10 border border-system-green/30 bg-white/[0.02] p-6">
      <h2 className="text-xl font-bold text-white">Get this routine</h2>
      <p className="mt-2 text-sm leading-7 text-white/60">
        Download the routine file and open it with Routines+, or scan the QR code from Routines+ on your Galaxy phone.
        New to Routines+? <Link href="/samsung-routines/routines-plus" className="text-system-green underline underline-offset-4">Read the Routines+ help page</Link>.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr} alt={`QR code for the ${routine.name} routine`} width={192} height={192} className="h-48 w-48 bg-white" />
        <div className="flex flex-col gap-3 font-mono text-[11px] uppercase tracking-wider">
          <a href={`/samsung-routines/${id}/download`} download className="border border-system-green/50 px-4 py-2 text-center text-system-green transition-colors hover:bg-system-green/10">Download routine file</a>
          <a href={routineShareLink(routine)} className="border border-white/15 px-4 py-2 text-center text-white/65 transition-colors hover:text-system-green">Open in Routines+ (on your phone)</a>
        </div>
      </div>
    </section>
  );
}
