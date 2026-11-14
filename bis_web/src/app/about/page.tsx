import { Award, Cpu, Layers, ShieldAlert, Users } from "lucide-react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TEAM_MEMBERS = [
  { name: "Mo. Furqan Qureshi", roll: "0827IT231086" },
  { name: "Shreyansh Sharma", roll: "0827IT231130" },
  { name: "Siddharth Joshi", roll: "0827IT231132" },
  { name: "Somil Jain", roll: "0827IT231135" },
] as const;

const MENTORS = [
  { role: "External Mentor", name: "Miss Anushka Joshi" },
  { role: "Internal Mentor", name: "Prof. Deepak Singh Chouhan" },
  { role: "Project In-charge", name: "Prof. Pawan Kumar Gupta" },
] as const;

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "About Project" }]} />

      <PageHeader
        tag="Project Team & Architecture"
        icon={Award}
        title="About BIS AI Standards Engine"
        description="B.Tech. Major Project (Session 2026–2027) — AI-Powered Recommendation Engine for Identifying Applicable Indian Standards for Procurement Specifications."
      />

      <Alert variant="warning">
        <ShieldAlert className="h-4 w-4" />
        <AlertTitle>Academic Prototype Notice</AlertTitle>
        <AlertDescription>
          Academic project prototype. Not an official BIS or Government of India portal. Refer to
          official BIS publications and Gazette notifications for authoritative information.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-ux4g-neutral-200 bg-white shadow-none">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="flex items-center gap-2 text-sm font-bold text-ux4g-neutral-900">
              <Users className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
              Project Team &amp; Academic Institution
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4 text-xs sm:text-sm">
            <div>
              <p className="font-bold text-ux4g-neutral-900">
                Acropolis Institute of Technology and Research, Indore
              </p>
              <p className="text-ux4g-neutral-600">
                Department of Information Technology · Affiliated to Rajiv Gandhi Proudyogiki
                Vishwavidyalaya (RGPV), Bhopal
              </p>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-ux4g-neutral-600">
                Bachelor of Technology Project Group
              </p>
              <div className="overflow-x-auto rounded-md border border-ux4g-neutral-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 font-semibold text-ux4g-primary-700">
                      <th scope="col" className="px-3 py-2">#</th>
                      <th scope="col" className="px-3 py-2">Student Name</th>
                      <th scope="col" className="px-3 py-2">Enrollment Number</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ux4g-neutral-200">
                    {TEAM_MEMBERS.map((m, idx) => (
                      <tr key={m.roll}>
                        <td className="px-3 py-2 text-ux4g-neutral-600">{idx + 1}</td>
                        <td className="px-3 py-2 font-semibold text-ux4g-neutral-900">{m.name}</td>
                        <td className="px-3 py-2 font-mono text-ux4g-neutral-700">{m.roll}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-ux4g-neutral-600">
                Academic Guidance &amp; Mentorship
              </p>
              <dl className="divide-y divide-ux4g-neutral-200 rounded-md border border-ux4g-neutral-200 text-xs">
                {MENTORS.map((g) => (
                  <div key={g.role} className="grid grid-cols-3 px-3 py-2">
                    <dt className="font-semibold text-ux4g-neutral-600">{g.role}</dt>
                    <dd className="col-span-2 font-semibold text-ux4g-neutral-900">{g.name}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </CardContent>
        </Card>

        <Card className="border-ux4g-neutral-200 bg-white shadow-none">
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="flex items-center gap-2 text-sm font-bold text-ux4g-neutral-900">
              <Layers className="h-4 w-4 text-ux4g-primary-600" aria-hidden="true" />
              System Architecture Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-4 text-xs leading-relaxed text-ux4g-neutral-700 sm:text-sm">
            <div className="flex gap-2.5">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-ux4g-primary-600" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ux4g-neutral-900">Hybrid Retrieval &amp; Grounded RAG</p>
                <p>
                  Combines BM25Okapi lexical scoring, TF-IDF matching, exact IS code extraction, and
                  dense BGE (<code className="font-mono text-ux4g-primary-700">BAAI/bge-base-en-v1.5</code>) embeddings in ChromaDB via Reciprocal Rank
                  Fusion (RRF), followed by post-generation citation verification.
                </p>
              </div>
            </div>

            <div className="border-t border-ux4g-neutral-200 pt-3">
              <p className="font-semibold text-ux4g-neutral-900">Deterministic Compliance Engine</p>
              <p>
                Separates numeric and unit-normalized engineering parameter evaluation from QCO
                evidence verification and legacy supersession detection.
              </p>
            </div>

            <div className="border-t border-ux4g-neutral-200 pt-3">
              <p className="font-semibold text-ux4g-neutral-900">Document Ingestion &amp; Reporting</p>
              <p>
                Parses uploaded PDF, DOCX, and TXT tenders via <code className="font-mono text-ux4g-primary-700">document_reader</code> and
                <code className="font-mono text-ux4g-primary-700">tender_extractor</code>, and generates structured DOCX (`python-docx`) and PDF
                (<code className="font-mono text-ux4g-primary-700">ReportLab</code>) deliverables.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
