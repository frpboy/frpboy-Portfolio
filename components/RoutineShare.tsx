import Link from "next/link";
import { samsungRoutineExports } from "@/lib/data/samsung-routine-exports";
import { routineQrSvg, routineShareLink } from "@/lib/samsung-routine-share";

export default async function RoutineShare({ id }: { id: string }) {
  const routine = samsungRoutineExports[id];
  if (!routine) return null;
  let qr: string | null = null;
  let px = 192;
  try {
    const svg = await routineQrSvg(routine);
    const modules = Number(/viewBox="0 0 (\d+) /.exec(svg)?.[1] ?? 0);
    // Keep about 5 screen pixels per QR module so big routines stay scannable.
    px = Math.min(640, Math.max(192, modules * 5));
    qr = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  } catch {
    // Routine too large for a QR code: keep the download, hide the QR.
  }
  return (
    <section aria-label="Download or scan this routine" className="mt-10 border border-system-green/30 bg-white/[0.02] p-6">
      <h2 className="text-xl font-bold text-white">Get this routine</h2>
      <p className="mt-2 text-sm leading-7 text-white/60">
        Download the routine file and open it with Routines+{qr ? ", or scan the QR code" : ""}.
        New to Routines+? <Link href="/samsung-routines/routines-plus" className="text-system-green underline underline-offset-4">Read the Routines+ help page</Link>.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-8">
        {qr ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qr} alt={`QR code for the ${routine.name} routine`} width={px} height={px} style={{ width: px, height: px, maxWidth: "100%" }} className="bg-white" />
        ) : null}
        <div className="flex flex-col gap-3 font-mono text-[11px] uppercase tracking-wider">
          <a href={`/samsung-routines/${id}/download`} download className="border border-system-green/50 px-4 py-2 text-center text-system-green transition-colors hover:bg-system-green/10">Download routine file</a>
          {qr ? <a href={routineShareLink(routine)} className="border border-white/15 px-4 py-2 text-center text-white/65 transition-colors hover:text-system-green">Open in Routines+ (on your phone)</a> : null}
        </div>
      </div>
    </section>
  );
}
