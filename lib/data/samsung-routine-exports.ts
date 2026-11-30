/**
 * Real Samsung Modes and Routines exports, one per routine id (same id as in
 * samsung-routines.ts). Each value is the exact JSON exported from a Galaxy
 * phone with Routines+ (document_id, version, name, conditions, actions).
 * Never hand-write these: the tags and intent_param values are Samsung
 * internal, so only add a routine here after exporting it from a phone.
 * Routines without an entry show the setup steps only (no download, no QR).
 */
export interface SamsungRoutineExport {
  document_id: "com.samsung.android.app.routines/routine";
  version: string;
  name: string;
  conditions: { package: string; tag: string; intent_param: string; is_negative: number }[];
  actions: { package: string; tag: string; intent_param: string; is_negative: number }[];
}

export const samsungRoutineExports: Record<string, SamsungRoutineExport> = {};
