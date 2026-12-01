import { createFileRoute, redirect } from "@tanstack/react-router";

// This project is a Customers page prototype; the home URL opens it directly.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Customer Experiences | Intelitor" },
      {
        name: "description",
        content: "Explore customer experiences with Intelitor professional security monitoring.",
      },
      { property: "og:title", content: "Customer Experiences | Intelitor" },
      {
        property: "og:description",
        content: "Explore customer experiences with Intelitor professional security monitoring.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/customers" });
  },
});
