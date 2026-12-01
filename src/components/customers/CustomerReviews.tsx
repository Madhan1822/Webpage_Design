import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { reviews } from "@/data/customers";
import { initials } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import { SectionHeading, Stars } from "./Stars";

const VISIBLE = 3;
const ROTATE_MS = 5000;

export function CustomerReviews() {
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reviews.length <= VISIBLE) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setStart((current) => (current + 1) % reviews.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const visible = Array.from({ length: Math.min(VISIBLE, reviews.length) }, (_, i) => {
    return reviews[(start + i) % reviews.length] ?? reviews[0]!;
  });

  return (
    <section id="customer-reviews" className="bg-primary/5 py-16 md:py-24">
      <div className="intelitor-container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
          text="Real feedback from the families and businesses Intelitor protects."
        />

        <div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {visible.map((review, i) => (
            <article
              key={`${start}-${review.name}`}
              className="intelitor-review-in flex h-full flex-col rounded-2xl border bg-card p-6 shadow-card"
              style={{ animationDelay: `${i * 100}ms` }}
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
                <Quote className="size-7 shrink-0 text-primary/20" aria-hidden="true" />
              </div>
              <Stars value={review.rating} className="mt-4" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {review.text}
              </p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-warning">
                Sample review
              </p>
            </article>
          ))}
        </div>

        {reviews.length > VISIBLE && (
          <div
            className="mt-8 flex justify-center gap-1.5"
            role="tablist"
            aria-label="Customer reviews"
          >
            {reviews.map((review, i) => (
              <button
                key={review.name}
                type="button"
                role="tab"
                aria-selected={i === start}
                aria-label={`Show reviews starting at ${review.name}`}
                onClick={() => setStart(i)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === start ? "w-7 bg-primary" : "w-2 bg-border hover:bg-primary/50",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
