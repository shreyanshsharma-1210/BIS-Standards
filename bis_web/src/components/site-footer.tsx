import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      role="contentinfo"
      className="mt-12 border-t-4 border-ux4g-secondary-500 bg-ux4g-primary-700 text-slate-200"
    >
      {/* Main Institutional Multi-Column Footer */}
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer core workflows" className="space-y-3 text-xs sm:text-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Core Workflows
            </h3>
            <ul className="space-y-2 text-slate-200">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Portal Overview
                </Link>
              </li>
              <li>
                <Link href="/chat" className="hover:text-white hover:underline">
                  AI Standards Recommendation
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-white hover:underline">
                  Search Standards
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="hover:text-white hover:underline">
                  Compliance Evaluator
                </Link>
              </li>
              <li>
                <Link href="/upload" className="hover:text-white hover:underline">
                  Tender / RFP Matrix
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer standards and data" className="space-y-3 text-xs sm:text-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Standards &amp; Reports
            </h3>
            <ul className="space-y-2 text-slate-200">
              <li>
                <Link href="/standards" className="hover:text-white hover:underline">
                  Indian Standards Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/standards/detail?is=IS%20694%3A2010"
                  className="hover:text-white hover:underline"
                >
                  Sample Standard Record
                </Link>
              </li>
              <li>
                <Link href="/reports" className="hover:text-white hover:underline">
                  Session Export Register
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white hover:underline">
                  Corpus Coverage &amp; Diagnostics
                </Link>
              </li>
              <li>
                <a
                  href="/docs"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-white hover:underline"
                >
                  OpenAPI Schema (/docs)
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer governance and policies" className="space-y-3 text-xs sm:text-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Governance &amp; Policies
            </h3>
            <ul className="space-y-2 text-slate-200">
              <li>
                <Link href="/help" className="hover:text-white hover:underline">
                  Help &amp; Evaluation Guide
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="hover:text-white hover:underline">
                  Accessibility Statement
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="hover:text-white hover:underline">
                  Portal Sitemap
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About Project &amp; Team
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-white hover:underline">
                  Disclaimer &amp; Corpus Policy
                </Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-3 text-xs sm:text-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Project Ownership &amp; References
            </h3>
            <p className="text-xs leading-relaxed text-slate-200">
              B.Tech Major Project (Session 2026–2027)
              <br />
              Department of Information Technology, Acropolis Institute of Technology and Research,
              Indore (Affiliated to RGPV, Bhopal).
            </p>
            <p className="text-xs text-slate-100">
              <strong>Last Updated:</strong> 30 Nov 2026
            </p>
            <div className="space-y-1 text-xs text-slate-200">
              <div>
                <a
                  href="https://www.bis.gov.in/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-white hover:underline"
                >
                  Bureau of Indian Standards (bis.gov.in)
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
              <div>
                <a
                  href="https://standards.bis.gov.in/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:text-white hover:underline"
                >
                  BIS Know Your Standards Portal
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Disclaimer Strip */}
      <div className="border-t border-white/10 bg-ux4g-primary-900">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-3 text-xs text-slate-200 sm:flex-row sm:items-center sm:px-6">
          <span>
            Academic decision-support prototype only. Refer to official BIS publications and Gazette
            notifications for statutory procurement determinations.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/help" className="hover:text-white hover:underline">
              Help
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/accessibility" className="hover:text-white hover:underline">
              Accessibility
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/sitemap" className="hover:text-white hover:underline">
              Sitemap
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/disclaimer" className="hover:text-white hover:underline">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
