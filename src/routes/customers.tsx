import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/customers/Hero";
import { RatingSummary } from "@/components/customers/RatingSummary";
import { TrustStats } from "@/components/customers/TrustStats";
import { CustomerReviews } from "@/components/customers/CustomerReviews";
import { CustomerStories } from "@/components/customers/CustomerStories";
import { FeedbackForm } from "@/components/customers/FeedbackForm";
import { SiteHeader } from "@/components/customers/SiteHeader";
import { SiteFooter } from "@/components/customers/SiteFooter";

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
        <RatingSummary />
        <TrustStats />
        <CustomerStories />
        <CustomerReviews />
        <FeedbackForm />
      </main>
      <SiteFooter />
    </>
  );
}
