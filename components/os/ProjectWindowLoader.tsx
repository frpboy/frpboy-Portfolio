"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import type { Project } from "@/lib/data/projects";

// The record window is only needed once a visitor opens one, so its code loads
// on first click instead of in the initial bundle.
const ProjectWindow = dynamic(() => import("./ProjectWindow"), { ssr: false });

const recordCache = new Map<string, Project>();

export default function ProjectWindowLoader({
  projectId,
  onClose,
}: {
  projectId: string | null;
  onClose: () => void;
}) {
  const [record, setRecord] = useState<Project | null>(null);
  const requested = useRef<string | null>(null);

  useEffect(() => {
    if (!projectId) {
      setRecord(null);
      requested.current = null;
      return;
    }
    const cached = recordCache.get(projectId);
    if (cached) {
      setRecord(cached);
      return;
    }
    if (requested.current === projectId) return;
    requested.current = projectId;
    let cancelled = false;
    fetch("/api/projects/" + projectId)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data: Project) => {
        recordCache.set(projectId, data);
        if (!cancelled) setRecord(data);
      })
      .catch(() => {
        if (!cancelled) {
          requested.current = null;
          onClose();
        }
      });
    return () => {
      cancelled = true;
    };
  }, [projectId, onClose]);

  return (
    <AnimatePresence>
      {record && projectId === record.id && <ProjectWindow project={record} onClose={onClose} />}
    </AnimatePresence>
  );
}
