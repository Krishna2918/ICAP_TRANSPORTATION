import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { company } from "@/lib/icap-data";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/tracking")({
  component: TrackingPage,
  head: () => ({
    meta: [
      { title: "Shipment Status | ICAP Transport Inc." },
      {
        name: "description",
        content:
          "Contact ICAP Transport dispatch directly for current shipment status and ETA information.",
      },
    ],
  }),
});

function TrackingPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Shipment status"
        title="Check an active load"
        description="Online tracking is not connected to ICAP's operations system. Contact dispatch directly for current shipment status and ETA information."
      />

      <section className="section-pad !pt-10">
        <div className="container-page max-w-3xl">
          <div className="rounded-[var(--radius-xl)] border border-border bg-bg-elevated p-6 shadow-[var(--shadow-sm)] sm:p-8">
            <h2 className="font-display text-xl font-semibold text-fg">
              Live tracking is not available on this website
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted">
              This page does not query ICAP dispatch systems and cannot verify a load by tracking
              number. Have your reference number ready and use one of the direct contact options
              below.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={company.phoneHref}>
                  <Phone className="h-4 w-4" />
                  Call {company.phone}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={company.emailHref}>
                  <Mail className="h-4 w-4" />
                  Email dispatch
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
