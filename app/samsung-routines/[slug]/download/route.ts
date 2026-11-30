import { samsungRoutines } from "@/lib/data/samsung-routines";
import { samsungRoutineExports } from "@/lib/data/samsung-routine-exports";
import { routineJsonText } from "@/lib/samsung-routine-share";

export function generateStaticParams() {
  return samsungRoutines.filter((r) => samsungRoutineExports[r.id]).map((r) => ({ slug: r.id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const routine = samsungRoutineExports[slug];
  if (!routine) return new Response("Not found", { status: 404 });
  return new Response(routineJsonText(routine), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.json"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
