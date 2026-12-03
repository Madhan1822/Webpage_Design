import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/customers/Hero";
import { RatingSummary } from "@/components/customers/RatingSummary";
import { CustomerStories } from "@/components/customers/CustomerStories";
import { CustomerReviews } from "@/components/customers/CustomerReviews";
import { FeedbackForm } from "@/components/customers/FeedbackForm";
import { SiteHeader } from "@/components/customers/SiteHeader";
import { SiteFooter } from "@/components/customers/SiteFooter";
import { CustomerFloatingActions } from "@/components/customers/CustomerFloatingActions";
import { AuditBanner } from "@/components/customers/AuditBanner";
import { ChevronRight, Home } from "lucide-react";

export const Route = createFileRoute("/customers")({
  head: () => ({
    meta: [
      { title: "Our Customers | Intelitor" },
      {
        name: "description",
        content:
          "Discover how Intelitor protects villas, apartments and businesses with 24/7 professional security monitoring.",
      },
      { property: "og:title", content: "Our Customers | Intelitor" },
      {
        property: "og:description",
        content: "Customer reviews and security stories from Intelitor.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CustomersPage,
});

function CustomersPage() {
  return (
    <>
      <SiteHeader />
      <main className="font-sans">
        <Hero />
        <nav aria-label="Breadcrumb" className="bg-background py-5 md:py-6">
          <div className="intelitor-container">
            <ol className="flex items-center gap-2 text-base text-muted-foreground">
              <li>
                <Home className="size-6" aria-hidden="true" />
                <span className="sr-only">Home</span>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="font-medium text-foreground">
                Customers
              </li>
            </ol>
          </div>
        </nav>
        <CustomerStories />
        <AuditBanner />
        <RatingSummary />
        <CustomerReviews />
        <FeedbackForm />
        <AuditBanner className="pb-10 md:pb-12" />
      </main>
      <SiteFooter />
      <CustomerFloatingActions />
    </>
  );
}
