import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { reviews } from "@/data/customers";
import { initials } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import { SectionHeading, Stars } from "./Stars";

const VISIBLE = 3;
const ROTATE_MS = 5000;

export function CustomerReviews() {
  const [start, setStart] = useState(0);

  useEffect(() => {
    if (reviews.length <= 1) return;
    const timer = window.setInterval(() => {
      setStart((current) => (current + 1) % reviews.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, []);

  const visible = Array.from({ length: Math.min(VISIBLE, reviews.length) }, (_, i) => {
    return reviews[(start + i) % reviews.length] ?? reviews[0]!;
  });
  const go = (direction: number) =>
    setStart((current) => (current + direction + reviews.length) % reviews.length);

  return (
    <section id="customer-reviews" className="bg-primary/10 py-12 md:py-16">
      <div className="intelitor-container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
          text="Real feedback from the families and businesses Intelitor protects."
        />

        <div className="flex items-center gap-2 md:gap-4">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous testimonials"
            aria-controls="customer-testimonials"
            className="size-9 shrink-0 rounded-full bg-background shadow-sm md:size-10"
            onClick={() => go(-1)}
          >
            <ChevronLeft />
          </Button>
          <div
            id="customer-testimonials"
            className="grid min-w-0 flex-1 items-stretch gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-6"
          >
            {visible.map((review, i) => (
              <article
                key={`${start}-${review.name}`}
                className={cn(
                  "intelitor-review-in flex h-full min-w-0 flex-col rounded-2xl border bg-card p-4 shadow-card sm:p-5 md:p-6",
                  i === 1 && "hidden md:flex",
                  i === 2 && "hidden lg:flex",
                )}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
                      {initials(review.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="break-words font-semibold text-foreground">{review.name}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                  </div>
                  <Quote className="size-6 shrink-0 text-primary/20" aria-hidden="true" />
                </div>
                <Stars value={review.rating} className="mt-4" />
                <p className="mt-3 flex-1 break-words text-sm leading-relaxed text-muted-foreground">
                  {review.text}
                </p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-warning">
                  Sample review
                </p>
              </article>
            ))}
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next testimonials"
            aria-controls="customer-testimonials"
            className="size-9 shrink-0 rounded-full bg-background shadow-sm md:size-10"
            onClick={() => go(1)}
          >
            <ChevronRight />
          </Button>
        </div>

        {reviews.length > 1 && (
          <div
            className="mt-6 flex justify-center gap-1.5"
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
