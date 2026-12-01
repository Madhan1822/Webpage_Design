import { useEffect, useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { googleReviews, googleSummary } from "@/data/customers";
import { Stars } from "./Stars";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/reviews";
import reviewImage from "@/assets/story-apartment.jpg";

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google">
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

export function RatingSummary() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const review = googleReviews[index] ?? googleReviews[0]!;

  useEffect(() => {
    if (paused || googleReviews.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % googleReviews.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const go = (dir: number) =>
    setIndex((current) => (current + dir + googleReviews.length) % googleReviews.length);

  return (
    <section id="reviews" className="bg-background py-16 md:py-24">
      <div className="intelitor-container">
        <div className="mb-10 text-center md:mb-14">
          <p className="intelitor-eyebrow mb-3">Verified on Google</p>
          <h2 className="font-display text-3xl font-semibold leading-tight md:text-[2.5rem]">
            Google Reviews
          </h2>
          <p className="mx-auto mt-3 text-base leading-relaxed text-muted-foreground lg:whitespace-nowrap">
            Real experiences. Genuine feedback. Lasting trust from the families and businesses we
            protect.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border shadow-card">
            <img
              src={reviewImage}
              alt="A gated residential community protected by Intelitor professional security monitoring"
              width={1200}
              height={800}
              loading="lazy"
              className="h-full min-h-[360px] w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(6,17,33,0.78)_100%)]"
              aria-hidden="true"
            />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-md md:inset-x-7 md:bottom-7">
              <div className="flex items-center gap-2.5">
                <BadgeCheck className="size-5 text-primary-light" aria-hidden="true" />
                <p className="font-display text-lg font-semibold">A Trusted Security Partner</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Protecting homes, families and businesses across India with 24/7 professional
                monitoring.
              </p>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border bg-card p-6 shadow-card md:p-8">
            <div className="flex flex-wrap items-center gap-4 border-b pb-6">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border bg-background">
                <GoogleLogo className="size-8" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Google Rating</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-display text-4xl font-bold leading-none text-foreground">
                    {googleSummary.rating}
                  </span>
                  <div>
                    <Stars value={5} className="[&_svg]:size-4" />
                    <p className="mt-1 text-xs text-muted-foreground">
                      {googleSummary.totalReviews} reviews on Google
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mt-6 flex-1"
              aria-live="polite"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <article
                key={index}
                className="intelitor-review-in flex h-full min-h-[236px] flex-col rounded-2xl border bg-background p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
                      {initials(review.name)}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{review.name}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                  </div>
                  <GoogleLogo className="size-7 shrink-0" />
                </div>
                <Stars value={review.rating} className="mt-4" />
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {review.text}
                </p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-warning">
                  Sample Google review
                </p>
              </article>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex gap-1.5" role="tablist" aria-label="Customer reviews">
                {googleReviews.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show review ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      i === index ? "w-7 bg-primary" : "w-2 bg-border hover:bg-primary/50",
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Previous review"
                  className="rounded-full"
                  onClick={() => go(-1)}
                >
                  <ChevronLeft />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Next review"
                  className="rounded-full"
                  onClick={() => go(1)}
                >
                  <ChevronRight />
                </Button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
              <Button asChild className="h-11 px-5 font-semibold">
                <a href={googleSummary.reviewsUrl} target="_blank" rel="noreferrer">
                  See All Reviews on Google <ExternalLink />
                </a>
              </Button>
              <p className="text-xs text-muted-foreground">
                Sample reviews — connect live Google reviews to display real feedback.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
