/**
 * Client-side session register for actual user-executed analyses and report exports.
 * Never pre-seeded with fake runs; stores only real runs triggered in this browser.
 */
import type { ComplianceResult, RecommendResponse, TenderAnalysisResponse } from "./api";

export type SessionRecordKind = "recommendation" | "compliance" | "tender";

export interface SessionAnalysisRecord {
  id: string;
  kind: SessionRecordKind;
  title: string;
  subtitle: string;
  statusLabel: string;
  createdAt: string;
  recommendationPayload?: Partial<RecommendResponse>;
  compliancePayload?: { product: string; standards: string[]; result: ComplianceResult };
  tenderPayload?: TenderAnalysisResponse;
}

const STORAGE_KEY = "bis_ai_session_register_v1";
const MAX_ENTRIES = 25;

export function loadSessionRegister(): SessionAnalysisRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendSessionRecord(record: Omit<SessionAnalysisRecord, "id" | "createdAt">) {
  if (typeof window === "undefined") return;
  try {
    const existing = loadSessionRegister();
    const entry: SessionAnalysisRecord = {
      ...record,
      id: `RUN-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...existing].slice(0, MAX_ENTRIES);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / private-browsing failures silently
  }
}

export function clearSessionRegister() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
