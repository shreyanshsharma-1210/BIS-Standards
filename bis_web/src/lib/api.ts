/**
 * Typed client for the BIS AI Standards Engine FastAPI service.
 * Mirrors `bis_scraper/src/bis_api/models/response.py`.
 */
import axios, { AxiosError, type AxiosRequestConfig } from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "/api/v1";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60_000,
  headers: { "Content-Type": "application/json" },
});

export interface ApiErrorBody {
  error: string;
  detail: string;
  request_id: string;
  status_code: number;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly requestId?: string;

  constructor(status: number, code: string, detail: string, requestId?: string) {
    super(detail);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.requestId = requestId;
  }
}

function toApiError(error: unknown): ApiError {
  if (error instanceof AxiosError) {
    const body = error.response?.data as Partial<ApiErrorBody> | undefined;
    if (body?.detail) {
      return new ApiError(
        body.status_code ?? error.response?.status ?? 0,
        body.error ?? "error",
        body.detail,
        body.request_id,
      );
    }
    if (error.code === "ECONNABORTED") {
      return new ApiError(0, "timeout", "The API took too long to answer. It may still be starting up.");
    }
    if (!error.response) {
      return new ApiError(
        0,
        "network_error",
        `Could not reach the API at ${API_BASE_URL}. Start it with: uvicorn bis_api.main:app --port 8000`,
      );
    }
    return new ApiError(
      error.response.status,
      "error",
      error.response.statusText || `HTTP ${error.response.status}`,
    );
  }
  return new ApiError(0, "unknown_error", String(error));
}

async function request<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const response = await api.request<T>(config);
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}

// ---------------------------------------------------------------------------
// health
// ---------------------------------------------------------------------------
export type ServiceStatus = "ok" | "degraded" | "unavailable";

export interface Health {
  status: ServiceStatus;
  version: string;
  detail: string;
  corpus: {
    standards: number;
    knowledge_base_standards?: number;
    chunks: number;
    current: number;
    superseded: number;
    compulsory: number;
    divisions: number;
    year_range: number[];
    data_dir: string;
  };
  retrieval: {
    bm25_chunks: number;
    bm25_standards: number;
    dense_enabled: boolean;
    vectors: number;
    embedder: string;
    backends_available: string[];
    reranker: string;
    error?: string;
  };
  qco: {
    entries: number;
    source: string;
    verified: boolean;
    verified_count?: number;
    superseded_count?: number;
    not_applicable_count?: number;
    not_found_count?: number;
    ambiguous_count?: number;
    seed_unverified_count?: number;
    coverage_note?: string;
  };
  llm: { provider: string; is_llm: boolean; model?: string };
  startup_ms: number;
  uptime_s: number;
  issues: string[];
}

export const health = () => request<Health>({ url: "/health", method: "GET" });

// ---------------------------------------------------------------------------
// search
// ---------------------------------------------------------------------------
export interface SearchResult {
  id: string;
  designation: string;
  title: string;
  division: string;
  year: number;
  is_current: boolean;
  score: number;
  rerank_score: number;
  found_by: Record<string, number>;
  archive_url: string;
  text: string;
  collection: string;
}

export interface SupersessionWarningItem {
  designation?: string;
  superseded_by?: string;
  replacement_in_dataset?: boolean;
  message?: string;
}

export interface SearchResponse {
  query: string;
  intent: string;
  filter: Record<string, unknown>;
  reranker: string;
  notes: string[];
  supersession_warnings: (string | SupersessionWarningItem)[];
  results: SearchResult[];
  took_ms: number;
}

export interface SearchParams {
  q: string;
  limit?: number;
  domain?: string;
  is_number?: string;
  year?: number;
  include_superseded?: boolean;
  include_passages?: boolean;
  reranker?: string;
}

export const search = (params: SearchParams) =>
  request<SearchResponse>({ url: "/search", method: "GET", params });

// ---------------------------------------------------------------------------
// recommend
// ---------------------------------------------------------------------------
export interface Citation {
  designation: string;
  title: string;
  canonical: string;
  is_current: boolean;
  superseded_by: string;
  archive_url: string;
  chunk_id: string;
}

export interface ComplianceStandardRow {
  input: string;
  designation: string;
  canonical: string;
  title: string;
  found_in_dataset: boolean;
  is_current: boolean;
  is_mandatory: boolean;
  applicability?: "APPLICABLE" | "NOT_APPLICABLE" | "CANDIDATE" | string;
  applicability_reason?: string;
  qco_evidence_state?:
    | "VERIFIED"
    | "SUPERSEDED_OR_CHANGED"
    | "NOT_APPLICABLE"
    | "NOT_FOUND"
    | "AMBIGUOUS"
    | "SEED_UNVERIFIED"
    | string;
  qco_source?: string;
  qco_source_url?: string;
  qco_title?: string;
  qco_notification?: string;
  qco_ministry?: string;
  qco_effective_date?: string;
  qco_evidence_notes?: string;
}

export interface SpecificationCheck {
  parameter: string;
  product_value: string;
  required_value: string;
  operator: string;
  unit: string;
  status: "PASS" | "FAIL" | "UNKNOWN" | "NOT_APPLICABLE" | string;
  standard?: string;
  clause?: string;
  evidence?: string;
  explanation?: string;
  source_url?: string;
  chunk_id?: string;
}

export interface ProductSpec {
  parameter: string;
  raw_value: string;
  numeric_value?: number;
  unit?: string;
  base_value?: number;
  base_unit?: string;
}

export interface ComplianceResult {
  product_description: string;
  sector: string;
  compliance_status: "COMPLIANT" | "PARTIAL" | "NON_COMPLIANT" | "UNKNOWN" | string;
  grade:
    | "FULLY COMPLIANT"
    | "MOSTLY COMPLIANT"
    | "PARTIALLY COMPLIANT"
    | "NON-COMPLIANT"
    | string;
  compliance_score: number;
  qco_source: string;
  qco_verified: boolean;
  qco_size: number;
  mandatory_expected: string[];
  mandatory_present: string[];
  mandatory_missing: string[];
  mandatory_candidates: string[];
  sector_candidates: string[];
  superseded_used: { used: string; replace_with: string; replacement_in_dataset: boolean }[];
  conflicts: { type?: string; standards?: string; detail?: string }[];
  product_specifications?: Record<string, ProductSpec>;
  specification_checks?: SpecificationCheck[];
  action_items: string[];
  limitations: string[];
  notes: string[];
  standards: ComplianceStandardRow[];
  weights: Record<string, number>;
  weights_redistributed: boolean;
  grade_capped_by: string;
  took_ms: number;
}

export interface SourceDocument {
  extractor: string;
  pages: number;
  chars: number;
  ok: boolean;
  reason: string;
  warnings: string[];
  filename?: string;
}

export interface ProductUnderstanding {
  product: string;
  application?: string;
  specifications?: Record<string, string>;
}

export interface ApplicableStandard {
  designation: string;
  title: string;
  relevance: string;
  reason: string;
  status: "current" | "superseded" | "unknown" | string;
}

export interface RelatedStandard {
  designation: string;
  title: string;
  relationship: string;
}

export interface EvidenceItem {
  designation: string;
  chunk_id?: string;
  reason: string;
}

export interface StructuredReport {
  summary: string;
  product_understanding?: ProductUnderstanding;
  applicable_standards?: ApplicableStandard[];
  related_standards?: RelatedStandard[];
  compliance_notes?: string[];
  warnings?: string[];
  evidence?: EvidenceItem[];
}

export interface RecommendResponse {
  question: string;
  answer: string;
  mode: "extractive" | "llm" | string;
  generator: string;
  intent: string;
  grounded: boolean;
  citations: Citation[];
  unsupported_citations: string[];
  warnings: string[];
  notes: string[];
  compliance: ComplianceResult | null;
  report?: StructuredReport | null;
  passages: SearchResult[] | null;
  source_document: SourceDocument | null;
  detected_designations: string[] | null;
  took_ms: number;
}

export interface RecommendParams {
  query: string;
  top_k?: number;
  include_passages?: boolean;
  sector?: string;
}

export const recommend = (params: RecommendParams) =>
  request<RecommendResponse>({ url: "/recommend", method: "POST", data: params });

export interface PdfRecommendResponse extends RecommendResponse {
  source_document: SourceDocument;
}

export async function recommendPdf(
  file: File,
  opts: { top_k?: number; include_passages?: boolean } = {},
): Promise<PdfRecommendResponse> {
  const form = new FormData();
  form.append("file", file, file.name);
  try {
    const response = await api.post<PdfRecommendResponse>("/recommend/pdf", form, {
      params: opts,
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 120_000,
    });
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}

// ---------------------------------------------------------------------------
// report export (DOCX and PDF)
// ---------------------------------------------------------------------------
function triggerBlobDownload(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

export async function downloadReportDocx(data: Partial<RecommendResponse>): Promise<string> {
  try {
    const response = await api.post("/report/docx", data, {
      responseType: "blob",
      timeout: 30_000,
    });
    const disposition = response.headers["content-disposition"] || "";
    const match = disposition.match(/filename="?([^"]+)"?/);
    const filename = match?.[1] || "bis_standards_report.docx";
    triggerBlobDownload(
      new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      }),
      filename,
    );
    return filename;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function downloadReportPdf(data: Partial<RecommendResponse>): Promise<string> {
  try {
    const response = await api.post("/report/pdf", data, {
      responseType: "blob",
      timeout: 30_000,
    });
    const disposition = response.headers["content-disposition"] || "";
    const match = disposition.match(/filename="?([^"]+)"?/);
    const filename = match?.[1] || "bis_standards_report.pdf";
    triggerBlobDownload(new Blob([response.data], { type: "application/pdf" }), filename);
    return filename;
  } catch (error) {
    throw toApiError(error);
  }
}

// ---------------------------------------------------------------------------
// compliance
// ---------------------------------------------------------------------------
export interface ComplianceParams {
  product_description: string;
  standards?: string[];
  sector?: string;
}

export const complianceCheck = (params: ComplianceParams) =>
  request<ComplianceResult>({ url: "/compliance/check", method: "POST", data: params });

export function gapReportUrl(product: string, standards: string[]): string {
  const params = new URLSearchParams({ product });
  standards.forEach((s) => params.append("standard", s));
  return `${API_BASE_URL}/compliance/report?${params.toString()}`;
}

export async function downloadGapReportPdf(product: string, standards: string[]): Promise<void> {
  const params = new URLSearchParams({ product, download: "1" });
  standards.forEach((s) => params.append("standard", s));
  const url = `${API_BASE_URL}/compliance/report?${params.toString()}`;
  const response = await api.get<Blob>(url, { responseType: "blob", timeout: 30_000 });
  triggerBlobDownload(new Blob([response.data], { type: "text/html" }), "bis_gap_report.html");
}

// ---------------------------------------------------------------------------
// standards
// ---------------------------------------------------------------------------
export interface StandardSummary {
  designation: string;
  canonical: string;
  title: string;
  division: string;
  committee: string;
  year: number;
  is_current: boolean;
  superseded_by: string;
  is_compulsory: boolean;
  archive_url: string;
}

export interface StandardsPage {
  total: number;
  offset: number;
  limit: number;
  returned: number;
  facets: { divisions: string[]; committees: string[] };
  standards: StandardSummary[];
}

export interface StandardDetail extends StandardSummary {
  status: string;
  keywords: string[];
  supersession: {
    canonical: string;
    designation: string;
    replacement_designation: string;
    replacement_canonical: string;
    replacement_year: number;
    in_dataset: boolean;
  } | null;
  related: { designation: string; title: string; year: number; is_current: boolean }[];
}

/**
 * Backend returns 1,953 merged in-memory records (due to unmerged KB records)
 * with an API max limit of 2,000. Fetching up to 2,000 allows `dedupeCanonicalStandards`
 * to reconstruct all 1,000 unique canonical standards cleanly.
 */
export const STANDARDS_PAGE_LIMIT = 2000;

export interface StandardsParams {
  division?: string;
  committee?: string;
  year_from?: number;
  year_to?: number;
  current_only?: boolean;
  compulsory_only?: boolean;
  limit?: number;
  offset?: number;
}

export const listStandards = (params: StandardsParams = {}) =>
  request<StandardsPage>({ url: "/standards", method: "GET", params });

export const getStandard = (isNumber: string) =>
  request<StandardDetail>({
    url: `/standards/${encodeURIComponent(isNumber)}`,
    method: "GET",
  });

// ---------------------------------------------------------------------------
// feedback
// ---------------------------------------------------------------------------
export interface FeedbackParams {
  query: string;
  helpful: boolean;
  correct_is?: string | null;
  comment?: string | null;
  request_id?: string | null;
}

export const sendFeedback = (params: FeedbackParams) =>
  request<{ saved: boolean; path: string; message: string }>({
    url: "/feedback",
    method: "POST",
    data: params,
  });

// ---------------------------------------------------------------------------
// tender analysis & report export
// Supports BOTH live FastAPI TenderAnalysisResponseOut and legacy mock shapes.
// ---------------------------------------------------------------------------
export interface TenderClause {
  clause_id: string;
  title?: string;
  heading?: string;
  clause_type?: string;
  text: string;
  page_number?: number | null;
  paragraph_index?: number | null;
  is_mandatory?: boolean;
  standards_referenced?: string[];
}

export interface TenderRequirement {
  requirement_id?: string;
  req_id?: string;
  clause_id?: string;
  parameter: string;
  specified_value: string;
  numeric_value?: number | null;
  numeric_max?: number | null;
  unit?: string;
  operator?: string;
  standard_references?: string[];
  standard_reference?: string | null;
  category?: string;
  is_mandatory: boolean;
  source_location?: string;
  raw_text?: string;
}

export interface TenderStandardAssessment {
  designation?: string;
  standard_code?: string;
  title?: string;
  applicability?: "APPLICABLE" | "NOT_APPLICABLE" | "CANDIDATE" | string;
  status?: "APPLICABLE" | "NOT_APPLICABLE" | "CANDIDATE" | string;
  applicability_reason?: string;
  reason?: string;
  scope_summary?: string;
  relevance_score?: number;
  is_mandatory_qco?: boolean;
  qco_mandatory?: boolean;
  is_current?: boolean;
  superseded_by?: string | null;
  citation_source?: string;
  qco_evidence_state?:
    | "VERIFIED"
    | "SUPERSEDED_OR_CHANGED"
    | "NOT_APPLICABLE"
    | "NOT_FOUND"
    | "AMBIGUOUS"
    | "SEED_UNVERIFIED"
    | string;
  qco_display?: string;
}

export interface TenderRequirementEvaluation {
  requirement_id?: string;
  req_id?: string;
  parameter: string;
  specified_value: string;
  standard?: string;
  standard_code?: string;
  required_standard_value?: string;
  standard_requirement?: string;
  status: "PASS" | "FAIL" | "UNKNOWN" | "NOT_APPLICABLE" | string;
  evaluation_reason?: string;
  reason?: string;
  clause_reference?: string;
  evidence_text?: string;
  is_mandatory?: boolean;
  category?: string;
  risk_level?: string;
  confidence?: number;
}

export interface TenderComplianceMatrix {
  tender_title?: string;
  product_description?: string;
  product_type?: string;
  sector?: string | null;
  total_clauses?: number;
  total_requirements?: number;
  evaluations?: TenderRequirementEvaluation[];
  requirement_evaluations?: TenderRequirementEvaluation[];
  standards_assessed: TenderStandardAssessment[];
  mandatory_qco_expected?: string[];
  mandatory_qco_present?: string[];
  mandatory_qco_missing?: string[];
  superseded_standards_cited?: Record<string, unknown>[];
  conflicts_detected?: Record<string, string>[];
  summary?: string;
  overall_status?: string;
  overall_grade?: string;
  status?: string;
  compliance_score: number;
  grade_capped_by?: string;
  risk_level?: string;
  risk_flags?: string[];
  key_risks?: string[];
  recommendations: string[];
  notes?: string[];
  qco_source?: string;
  qco_verified?: boolean;
  created_at?: string;
}

export interface TenderAnalysisResponse {
  filename?: string | null;
  media_type?: string;
  source_type?: string;
  document_type?: string;
  character_count?: number;
  total_characters?: number;
  page_count?: number;
  pages?: number;
  clauses: TenderClause[];
  requirements: TenderRequirement[];
  detected_standards?: string[];
  standards_detected?: string[];
  compliance_matrix?: TenderComplianceMatrix | null;
  took_ms?: number;
  processing_time_ms?: number;
  warnings?: string[];
  error?: string | null;
}

export interface TenderAnalyzeTextParams {
  tender_text: string;
  title?: string;
  product_type?: string;
  sector?: string;
}

export interface NormalizedTenderAnalysis {
  title: string;
  filename: string;
  sourceType: string;
  pageCount: number;
  characterCount: number;
  processingMs: number;
  productDescription: string;
  sector: string;
  overallStatus: string;
  overallGrade: string;
  complianceScore: number;
  riskLevel: string;
  summary: string;
  qcoSource: string;
  qcoVerified: boolean;
  mandatoryQcoPresent: string[];
  mandatoryQcoMissing: string[];
  gradeCappedBy: string;
  evaluations: {
    id: string;
    parameter: string;
    specifiedValue: string;
    standard: string;
    requiredValue: string;
    status: string;
    reason: string;
    clauseRef: string;
    evidenceText: string;
  }[];
  standardsAssessed: {
    designation: string;
    title: string;
    status: string;
    reason: string;
    isMandatoryQco: boolean;
    qcoEvidenceState: string;
    qcoDisplay: string;
    isCurrent: boolean;
    supersededBy: string;
    citationSource: string;
    relevanceScore?: number;
  }[];
  clauses: {
    clauseId: string;
    title: string;
    clauseType: string;
    text: string;
    pageNumber: number | null;
    isMandatory: boolean;
    standardsReferenced: string[];
  }[];
  detectedStandards: string[];
  riskFlags: string[];
  recommendations: string[];
  notes: string[];
  warnings: string[];
}

export function normalizeTenderAnalysis(raw: TenderAnalysisResponse): NormalizedTenderAnalysis {
  const m = raw.compliance_matrix;
  const rawEvals = m?.evaluations ?? m?.requirement_evaluations ?? [];
  const evaluations = rawEvals.map((ev, idx) => ({
    id: ev.requirement_id || ev.req_id || `REQ-${idx + 1}`,
    parameter: ev.parameter || "Parameter",
    specifiedValue: ev.specified_value || "—",
    standard: ev.standard || ev.standard_code || "—",
    requiredValue: ev.required_standard_value || ev.standard_requirement || "No confirmed standard requirement",
    status: (ev.status || "UNKNOWN").toUpperCase(),
    reason: ev.evaluation_reason || ev.reason || "",
    clauseRef: ev.clause_reference || "",
    evidenceText: ev.evidence_text || "",
  }));

  const standardsAssessed = (m?.standards_assessed ?? []).map((std) => ({
    designation: std.designation || std.standard_code || "Unknown",
    title: std.title || std.scope_summary || "",
    status: (std.applicability || std.status || "CANDIDATE").toUpperCase(),
    reason: std.applicability_reason || std.reason || "",
    isMandatoryQco: Boolean(std.is_mandatory_qco ?? std.qco_mandatory),
    qcoEvidenceState: std.qco_evidence_state || "",
    qcoDisplay: std.qco_display || "",
    isCurrent: std.is_current ?? true,
    supersededBy: std.superseded_by || "",
    citationSource: std.citation_source || "",
    relevanceScore: std.relevance_score,
  }));

  const clauses = (raw.clauses ?? []).map((cl, idx) => ({
    clauseId: cl.clause_id || `CL-${idx + 1}`,
    title: cl.title || cl.heading || "Clause Specification",
    clauseType: cl.clause_type || "general",
    text: cl.text || "",
    pageNumber: cl.page_number ?? null,
    isMandatory: Boolean(cl.is_mandatory),
    standardsReferenced: cl.standards_referenced ?? [],
  }));

  const failCount = evaluations.filter((e) => e.status === "FAIL").length;
  const riskFlags = m?.risk_flags ?? m?.key_risks ?? [];
  const derivedRisk =
    m?.risk_level ||
    (failCount > 0 || (m?.mandatory_qco_missing?.length ?? 0) > 0
      ? "HIGH"
      : riskFlags.length > 0
      ? "MEDIUM"
      : evaluations.length > 0
      ? "LOW"
      : "UNKNOWN");

  const filename = raw.filename || "Tender Specification";
  const sourceType = (raw.source_type || raw.document_type || "txt").toUpperCase();

  return {
    title: m?.tender_title || filename,
    filename,
    sourceType,
    pageCount: raw.page_count ?? raw.pages ?? 1,
    characterCount: raw.character_count ?? raw.total_characters ?? 0,
    processingMs: raw.took_ms ?? raw.processing_time_ms ?? 0,
    productDescription: m?.product_description || m?.product_type || "",
    sector: m?.sector || "",
    overallStatus: m?.overall_status || m?.status || "UNKNOWN",
    overallGrade: m?.overall_grade || m?.overall_status || m?.status || "UNKNOWN",
    complianceScore: m?.compliance_score ?? 0,
    riskLevel: derivedRisk,
    summary: m?.summary || (m?.notes?.length ? m.notes.join(" ") : ""),
    qcoSource: m?.qco_source || "",
    qcoVerified: Boolean(m?.qco_verified),
    mandatoryQcoPresent: m?.mandatory_qco_present ?? [],
    mandatoryQcoMissing: m?.mandatory_qco_missing ?? [],
    gradeCappedBy: m?.grade_capped_by || "",
    evaluations,
    standardsAssessed,
    clauses,
    detectedStandards: raw.detected_standards ?? raw.standards_detected ?? [],
    riskFlags,
    recommendations: m?.recommendations ?? [],
    notes: m?.notes ?? [],
    warnings: raw.warnings ?? [],
  };
}

export function buildTenderReportExportPayload(raw: TenderAnalysisResponse): Record<string, unknown> {
  const norm = normalizeTenderAnalysis(raw);
  return {
    tender_title: norm.title,
    product_description: norm.productDescription || norm.filename,
    sector: norm.sector || null,
    compliance_matrix: raw.compliance_matrix ?? {},
    clauses: raw.clauses ?? [],
    requirements: raw.requirements ?? [],
    detected_standards: norm.detectedStandards,
    warnings: norm.warnings,
  };
}

export async function analyzeTenderFile(
  file: File,
  opts: { product_type?: string; sector?: string } = {},
): Promise<TenderAnalysisResponse> {
  const form = new FormData();
  form.append("file", file, file.name);
  if (opts.product_type) {
    form.append("product_description", opts.product_type);
  }
  if (opts.sector) {
    form.append("sector", opts.sector);
  }
  try {
    const response = await api.post<TenderAnalysisResponse>("/tender/analyze/file", form, {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 120_000,
    });
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}

export function analyzeTenderText(params: TenderAnalyzeTextParams): Promise<TenderAnalysisResponse> {
  return request<TenderAnalysisResponse>({
    url: "/tender/analyze/text",
    method: "POST",
    data: {
      text: params.tender_text,
      title: params.title,
      product_description: params.product_type,
      sector: params.sector,
    },
  });
}

export async function downloadTenderReportDocx(
  data: TenderAnalysisResponse | Record<string, unknown>,
): Promise<string> {
  const payload =
    "clauses" in data && "compliance_matrix" in data && !("tender_title" in data)
      ? buildTenderReportExportPayload(data as TenderAnalysisResponse)
      : data;
  try {
    const response = await api.post("/tender/report/docx", payload, {
      responseType: "blob",
      timeout: 30_000,
    });
    const disposition = response.headers["content-disposition"] || "";
    const match = disposition.match(/filename="?([^"]+)"?/);
    const filename = match?.[1] || "tender_compliance_report.docx";
    triggerBlobDownload(
      new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      }),
      filename,
    );
    return filename;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function downloadTenderReportPdf(
  data: TenderAnalysisResponse | Record<string, unknown>,
): Promise<string> {
  const payload =
    "clauses" in data && "compliance_matrix" in data && !("tender_title" in data)
      ? buildTenderReportExportPayload(data as TenderAnalysisResponse)
      : data;
  try {
    const response = await api.post("/tender/report/pdf", payload, {
      responseType: "blob",
      timeout: 30_000,
    });
    const disposition = response.headers["content-disposition"] || "";
    const match = disposition.match(/filename="?([^"]+)"?/);
    const filename = match?.[1] || "tender_compliance_report.pdf";
    triggerBlobDownload(new Blob([response.data], { type: "application/pdf" }), filename);
    return filename;
  } catch (error) {
    throw toApiError(error);
  }
}
