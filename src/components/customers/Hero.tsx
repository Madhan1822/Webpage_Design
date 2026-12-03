import { ShieldCheck, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-villa-security-clean.jpg";
import { scrollTo } from "./Stars";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" className="size-6" role="img" aria-label="Google">
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[58vh] overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-[position:center_15%] md:bg-[length:140%_auto] md:bg-[position:left_35%]"
        style={{ backgroundImage: `url(${heroImg})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,17,33,0.55)_0%,rgba(6,17,33,0.68)_55%,rgba(6,17,33,0.82)_100%)]"
        aria-hidden="true"
      />
      <div className="intelitor-container relative flex min-h-[58vh] flex-col items-start justify-center pb-12 pt-32 text-left md:pb-14 md:pt-32">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          <ShieldCheck className="size-4" aria-hidden="true" /> Our Customers
        </p>
        <h1 className="max-w-5xl font-display text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.4rem] xl:text-[2.75rem]">
          Trusted by homes, businesses and communities across{" "}
          <span className="text-primary-light">South India.</span>
        </h1>
        <p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
          From private villas and residential communities to businesses, discover how Intelitor
          helps protect people, properties and the things that matter most.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            className="h-12 rounded-md px-6 text-base font-semibold shadow-glow"
            onClick={() => scrollTo("feedback")}
          >
            Request a site audit <ArrowRight />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 rounded-md border-white/40 bg-white/5 px-6 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/15 hover:text-white"
            onClick={() => scrollTo("stories")}
          >
            <BookOpen /> Read case studies
          </Button>
        </div>
        <div
          className="mt-5 inline-flex items-center rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm"
          role="group"
          aria-label="Google rating: x out of 5"
        >
          <div className="leading-tight" aria-hidden="true">
            <p className="flex items-center gap-2 text-base font-bold text-star">
              ★ x/5
              <GoogleLogo />
            </p>
            <p className="mt-0.5 text-xs font-semibold text-white/80">Google Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
