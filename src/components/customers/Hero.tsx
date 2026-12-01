import { ShieldCheck, ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-villa-security.jpg";
import { scrollTo } from "./Stars";

export function Hero() {
  return (
    <section className="relative overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${heroImg})`, backgroundPosition: "center 42%" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,17,33,0.55)_0%,rgba(6,17,33,0.68)_55%,rgba(6,17,33,0.82)_100%)]"
        aria-hidden="true"
      />

      <div className="intelitor-container relative flex min-h-[600px] flex-col items-center justify-center py-24 text-center sm:min-h-[680px] lg:min-h-[calc(100vh-88px)]">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          <ShieldCheck className="size-4" aria-hidden="true" /> Our Customers
        </p>
        <h1 className="max-w-5xl font-display text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.6rem] md:text-5xl lg:text-[3.4rem]">
          Trusted by Customers.
          <br />
          <span className="text-primary-light">Committed to Their Security.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          From private villas and residential communities to businesses, discover how Intelitor
          helps protect people, properties and the things that matter most.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="h-12 rounded-md px-6 text-base font-semibold shadow-glow"
            onClick={() => scrollTo("stories")}
          >
            See Customer Stories <ArrowRight />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 rounded-md border-white/40 bg-white/5 px-6 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/15 hover:text-white"
            onClick={() => scrollTo("feedback")}
          >
            <MessageSquare /> Share Your Feedback
          </Button>
        </div>
      </div>
    </section>
  );
}
