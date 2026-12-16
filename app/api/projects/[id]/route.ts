import { NextResponse } from "next/server";
import { projects } from "@/lib/data/projects";

export const dynamic = "force-static";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const project = projects.find((entry) => entry.id === id);
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  return NextResponse.json(project);
}
