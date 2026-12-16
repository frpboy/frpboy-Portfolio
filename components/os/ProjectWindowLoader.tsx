"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import type { Project } from "@/lib/data/projects";

// The record window is only needed once a visitor opens one, so its code loads
// on first click instead of in the initial bundle.
const ProjectWindow = dynamic(() => import("./ProjectWindow"), { ssr: false });

export default function ProjectWindowLoader({
  projectId,
  onClose,
}: {
  projectId: string | null;
  onClose: () => void;
}) {
  const [records, setRecords] = useState<Record<string, Project>>({});

  useEffect(() => {
    if (!projectId || records[projectId]) return;
    let cancelled = false;
    fetch("/api/projects/" + projectId)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data: Project) => {
        if (cancelled) return;
        setRecords((previous) => (previous[projectId] ? previous : { ...previous, [projectId]: data }));
      })
      .catch(() => {
        if (!cancelled) onClose();
      });
    return () => {
      cancelled = true;
    };
  }, [projectId, records, onClose]);

  const record = projectId ? records[projectId] ?? null : null;

  return (
    <AnimatePresence>
      {record && <ProjectWindow project={record} onClose={onClose} />}
    </AnimatePresence>
  );
}
