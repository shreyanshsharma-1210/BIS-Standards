import { CheckCircle2, Contrast, Keyboard, ShieldCheck, Type } from "lucide-react";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AccessibilityPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Accessibility Statement" }]} />

      <PageHeader
        tag="GIGW 3.0 & WCAG 2.1 AA"
        icon={ShieldCheck}
        title="Accessibility Statement"
        description="Commitment to universal usability, keyboard operability, and assistive-technology compatibility across the BIS AI Standards Engine academic prototype."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="flex items-center gap-2 text-sm font-bold text-ux4g-primary-700">
              <Type className="h-4 w-4" aria-hidden="true" />
              Text Resizing &amp; Display Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-4 text-sm text-ux4g-neutral-700">
            <p>
              Use the top utility strip controls (<strong>A-</strong>, <strong>A</strong>,{" "}
              <strong>A+</strong>) to adjust base typography size across all pages. Preferences are
              persisted in your browser.
            </p>
            <p>
              All pages support browser zoom up to 200% without horizontal layout breakage.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="flex items-center gap-2 text-sm font-bold text-ux4g-primary-700">
              <Contrast className="h-4 w-4" aria-hidden="true" />
              High-Contrast Mode &amp; Reduced Motion
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-4 text-sm text-ux4g-neutral-700">
            <p>
              Activate <strong>High Contrast</strong> in the utility strip to switch surfaces,
              borders, and links to maximum-contrast colors meeting WCAG 2.1 AA/AAA thresholds.
            </p>
            <p>
              System-level <code className="font-mono text-xs">prefers-reduced-motion</code>{" "}
              settings are respected automatically.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="flex items-center gap-2 text-sm font-bold text-ux4g-primary-700">
              <Keyboard className="h-4 w-4" aria-hidden="true" />
              Keyboard Navigation &amp; Landmarks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-4 text-sm text-ux4g-neutral-700">
            <p>
              Press <kbd className="rounded border border-ux4g-neutral-300 px-1.5 py-0.5 text-xs">Tab</kbd>{" "}
              from any page to reveal the <strong>Skip to main content</strong> link. All forms,
              tabs, navigation menus, and table controls are keyboard-operable with visible focus
              outlines.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-ux4g-neutral-200 bg-ux4g-neutral-50 py-3">
            <CardTitle className="flex items-center gap-2 text-sm font-bold text-ux4g-primary-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Compliance Scope &amp; Feedback
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-4 text-sm text-ux4g-neutral-700">
            <p>
              This academic B.Tech Major Project prototype aligns with WCAG 2.1 Level AA and
              GIGW 3.0 structural practices. It does not claim formal STQC certification.
            </p>
            <p>
              For workflow instructions, visit{" "}
              <Link href="/help" className="font-semibold text-ux4g-primary-500 underline">
                Help &amp; User Guide
              </Link>
              .
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
