import { AxiosError } from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ApiError,
  api,
  API_BASE_URL,
  gapReportUrl,
  getStandard,
  listStandards,
  recommend,
  type ApiErrorBody,
} from "@/lib/api";

/**
 * These run against a stubbed adapter, not a server, so they are deterministic
 * and cover the paths that are hard to trigger against a healthy API: network
 * failure, timeout, and each documented error status.
 */
function respondWith(status: number, body: unknown) {
  return async (config: Record<string, unknown>) => {
    // A network failure: an AxiosError with no `response` at all. That absence
    // is what the client keys on, so the stub has to reproduce it.
    if (status === 0) {
      throw new AxiosError("Network Error", "ERR_NETWORK", config as never);
    }
    const response = {
      data: body,
      status,
      statusText: String(status),
      headers: {},
      config,
    };
    if (status >= 200 && status < 300) return response;
    // Real axios adapters reject non-2xx by calling `settle`. Returning the
    // response object instead -- the obvious way to write this stub -- makes
    // axios resolve a 404 as success and the client's error mapping is never
    // exercised. That mistake is what these tests caught the first time.
    throw new AxiosError(
      `Request failed with status code ${status}`,
      "ERR_BAD_REQUEST",
      config as never,
      null,
      response as never,
    );
  };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("base URL", () => {
  it("defaults to a relative path so the browser never needs to reach another host", () => {
    // The single most important property of the client. An absolute
    // http://localhost:8000 default works only when the browser happens to be on
    // the same machine as the API, and fails everywhere else with an error that
    // reads like the API is down.
    expect(API_BASE_URL.startsWith("/")).toBe(true);
    expect(API_BASE_URL).not.toContain("localhost");
  });
});

describe("error mapping", () => {
  it("preserves the API's error body verbatim", async () => {
    const body: ApiErrorBody = {
      error: "not_found",
      detail: "'IS 99999' is not in this dataset. It holds 197 of archive.org's ~22,025 standards.",
      request_id: "abc123",
      status_code: 404,
    };
    api.defaults.adapter = respondWith(404, body) as never;

    const error = (await getStandard("IS 99999").catch((e) => e)) as ApiError;
    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(404);
    expect(error.code).toBe("not_found");
    expect(error.requestId).toBe("abc123");
    // The API's message is kept exactly. Replacing it with "Request failed"
    // would throw away the diagnosis the API went to the trouble of producing.
    expect(error.message).toContain("22,025");
  });

  it("turns a network failure into an instruction, not a stack trace", async () => {
    api.defaults.adapter = respondWith(0, null) as never;
    const error = (await listStandards().catch((e) => e)) as ApiError;
    expect(error.code).toBe("network_error");
    expect(error.message).toContain("uvicorn bis_api.main:app");
  });

  it("keeps a 503 as a 503 so the UI can say the data is missing", async () => {
    api.defaults.adapter = respondWith(503, {
      error: "service_unavailable",
      detail: "bis_data/ is not loaded, so there is nothing to search.",
      request_id: "r1",
      status_code: 503,
    }) as never;
    const error = (await listStandards().catch((e) => e)) as ApiError;
    expect(error.status).toBe(503);
    expect(error.code).toBe("service_unavailable");
  });

  it("survives an error response with no recognisable body", async () => {
    api.defaults.adapter = respondWith(500, "plain text, not JSON") as never;
    const error = (await listStandards().catch((e) => e)) as ApiError;
    expect(error.status).toBe(500);
    expect(error.message.length).toBeGreaterThan(0);
  });
});

describe("success paths", () => {
  it("returns the parsed body unchanged", async () => {
    const payload = { total: 197, returned: 1, standards: [] };
    api.defaults.adapter = respondWith(200, payload) as never;
    await expect(listStandards()).resolves.toEqual(payload);
  });

  it("sends POST bodies as JSON", async () => {
    let seen: unknown;
    api.defaults.adapter = (async (config: { data?: unknown }) => {
      seen = typeof config.data === "string" ? JSON.parse(config.data) : config.data;
      return { data: { answer: "ok" }, status: 200, statusText: "OK", headers: {}, config };
    }) as never;

    await recommend({ query: "IS 269", top_k: 3 });
    expect(seen).toEqual({ query: "IS 269", top_k: 3 });
  });
});

describe("gapReportUrl", () => {
  it("is relative, so it resolves against whatever origin the app is served from", () => {
    expect(gapReportUrl("cement", ["IS 269:1989"]).startsWith("/")).toBe(true);
  });

  it("encodes the product and repeats the standard parameter", () => {
    const url = gapReportUrl("33 grade cement", ["IS 269:1989", "IS 456:2000"]);
    expect(url).toContain("product=33+grade+cement");
    expect(url).toContain("standard=IS+269%3A1989");
    expect(url).toContain("standard=IS+456%3A2000");
  });
});

describe("tender api", () => {
  it("calls /tender/analyze/text with structured parameters", async () => {
    let seenConfig: unknown;
    api.defaults.adapter = (async (config: unknown) => {
      seenConfig = config;
      return {
        data: {
          document_type: "txt",
          pages: 1,
          total_characters: 100,
          clauses: [],
          requirements: [],
          compliance_matrix: {
            tender_title: "Test Tender",
            product_type: "LED Light",
            total_clauses: 0,
            total_requirements: 0,
            standards_assessed: [],
            requirement_evaluations: [],
            summary: "All good",
            overall_status: "COMPLIANT",
            compliance_score: 1.0,
            risk_level: "LOW",
            key_risks: [],
            recommendations: [],
            created_at: "2026-09-21T00:00:00Z",
          },
          standards_detected: ["IS 10322"],
          processing_time_ms: 50.0,
        },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };
    }) as never;

    const { analyzeTenderText } = await import("@/lib/api");
    const result = await analyzeTenderText({
      tender_text: "Clause 1: The luminaires shall comply with IS 10322.",
      title: "Test Tender",
      product_type: "LED Light",
    });

    expect(result.compliance_matrix?.tender_title).toBe("Test Tender");
    expect(result.compliance_matrix?.overall_status).toBe("COMPLIANT");
    expect((seenConfig as { url?: string })?.url).toBe("/tender/analyze/text");
    const rawData = (seenConfig as { data?: string | { text?: string; product_description?: string } })?.data;
    const parsedData = typeof rawData === "string" ? JSON.parse(rawData) : rawData;
    expect(parsedData?.text).toBe(
      "Clause 1: The luminaires shall comply with IS 10322.",
    );
    expect(parsedData?.product_description).toBe("LED Light");
  });

  it("normalizes live FastAPI tender response fields and builds export payload", async () => {
    const { normalizeTenderAnalysis, buildTenderReportExportPayload } = await import("@/lib/api");
    const livePayload = {
      filename: "nit_cable.pdf",
      source_type: "pdf",
      page_count: 4,
      character_count: 3400,
      took_ms: 145.2,
      clauses: [
        {
          clause_id: "CL-01",
          title: "Voltage Rating",
          clause_type: "electrical",
          text: "Rated voltage shall be 1100 V AC.",
          page_number: 2,
          is_mandatory: true,
          standards_referenced: ["IS 694:2010"],
        },
      ],
      requirements: [
        {
          requirement_id: "REQ-01",
          clause_id: "CL-01",
          parameter: "Rated Voltage",
          specified_value: "1100 V",
          unit: "V",
          operator: "<=",
          is_mandatory: true,
          standard_references: ["IS 694:2010"],
        },
      ],
      detected_standards: ["IS 694:2010"],
      compliance_matrix: {
        tender_title: "NIT Supply of 1100V Cables",
        product_description: "PVC Insulated Copper Cable",
        sector: "cables",
        evaluations: [
          {
            requirement_id: "REQ-01",
            parameter: "Rated Voltage",
            specified_value: "1100 V",
            standard: "IS 694:2010",
            required_standard_value: "<= 1100 V",
            status: "PASS",
            evaluation_reason: "Within voltage class.",
            clause_reference: "Clause 1.1",
          },
          {
            requirement_id: "REQ-02",
            parameter: "Tensile Strength",
            specified_value: "12.5 N/mm2",
            standard: "IS 694:2010",
            required_standard_value: "",
            status: "UNKNOWN",
            evaluation_reason: "No deterministic threshold indexed.",
          },
        ],
        standards_assessed: [
          {
            designation: "IS 694:2010",
            title: "PVC insulated cables",
            applicability: "APPLICABLE",
            applicability_reason: "Exact voltage and insulation match.",
            is_mandatory_qco: true,
            qco_evidence_state: "VERIFIED",
          },
        ],
        overall_status: "PARTIAL",
        overall_grade: "PARTIALLY COMPLIANT",
        compliance_score: 0.72,
        grade_capped_by: "UNKNOWN parameter requires manual review",
        recommendations: ["Verify tensile strength test clause manually."],
      },
    };

    const norm = normalizeTenderAnalysis(livePayload);
    expect(norm.title).toBe("NIT Supply of 1100V Cables");
    expect(norm.sourceType).toBe("PDF");
    expect(norm.pageCount).toBe(4);
    expect(norm.evaluations).toHaveLength(2);
    expect(norm.evaluations[1].status).toBe("UNKNOWN");
    expect(norm.standardsAssessed[0].designation).toBe("IS 694:2010");
    expect(norm.standardsAssessed[0].qcoEvidenceState).toBe("VERIFIED");

    const exportPayload = buildTenderReportExportPayload(livePayload);
    expect(exportPayload.tender_title).toBe("NIT Supply of 1100V Cables");
    expect(exportPayload.sector).toBe("cables");
  });

  it("uploads tender files via FormData using backend field names", async () => {
    let capturedData: FormData | undefined;
    let capturedUrl: string | undefined;
    api.defaults.adapter = (async (config: unknown) => {
      const cfg = config as { url?: string; data?: FormData };
      capturedUrl = cfg.url;
      capturedData = cfg.data;
      return {
        data: { filename: "sample.txt", clauses: [], requirements: [] },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };
    }) as never;

    const { analyzeTenderFile } = await import("@/lib/api");
    const file = new File(["Clause 1: IS 694"], "sample.txt", { type: "text/plain" });
    await analyzeTenderFile(file, { product_type: "Copper Cable", sector: "cables" });

    expect(capturedUrl).toBe("/tender/analyze/file");
    expect(capturedData?.get("product_description")).toBe("Copper Cable");
    expect(capturedData?.get("sector")).toBe("cables");
  });

  it("uploads product specification PDFs to /recommend/pdf", async () => {
    let capturedData: FormData | undefined;
    let capturedUrl: string | undefined;
    let capturedParams: Record<string, unknown> | undefined;
    api.defaults.adapter = (async (config: unknown) => {
      const cfg = config as { url?: string; data?: FormData; params?: Record<string, unknown> };
      capturedUrl = cfg.url;
      capturedData = cfg.data;
      capturedParams = cfg.params;
      return {
        data: {
          question: "[PDF: cable_spec.pdf]",
          answer: "Matched IS 694:2010",
          mode: "extractive",
          generator: "ExtractiveGenerator",
          intent: "recommendation",
          grounded: true,
          citations: [],
          unsupported_citations: [],
          warnings: [],
          notes: [],
          compliance: null,
          passages: null,
          source_document: {
            extractor: "pypdf",
            pages: 1,
            chars: 180,
            ok: true,
            reason: "",
            warnings: [],
            filename: "cable_spec.pdf",
          },
          detected_designations: ["IS 694:2010"],
          took_ms: 42.1,
        },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };
    }) as never;

    const { recommendPdf } = await import("@/lib/api");
    const pdf = new File(["%PDF-1.4\nIS 694:2010 PVC cable"], "cable_spec.pdf", {
      type: "application/pdf",
    });
    const res = await recommendPdf(pdf, { top_k: 6, include_passages: false });

    expect(capturedUrl).toBe("/recommend/pdf");
    expect(capturedParams).toEqual({ top_k: 6, include_passages: false });
    expect((capturedData?.get("file") as File | null)?.name).toBe("cable_spec.pdf");
    expect(res.detected_designations).toEqual(["IS 694:2010"]);
    expect(res.source_document?.pages).toBe(1);
  });
});

