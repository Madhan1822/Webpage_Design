import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { reviews } from "@/data/customers";
import { initials } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import { SectionHeading, Stars } from "./Stars";

const ROTATE_MS = 5000;

export function CustomerReviews() {
  const [start, setStart] = useState(0);
  const [api, setApi] = useState<CarouselApi | null>(null);

  useEffect(() => {
    if (!api || reviews.length <= 1) return;
    const timer = window.setInterval(() => {
      api.scrollNext();
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const updateStart = () => setStart(api.selectedScrollSnap());
    updateStart();
    api.on("select", updateStart);
    api.on("reInit", updateStart);
    return () => {
      api.off("select", updateStart);
      api.off("reInit", updateStart);
    };
  }, [api]);

  return (
    <section
      id="customer-reviews"
      className="bg-[#0B4699] py-12 md:py-16"
      style={{ backgroundImage: 'url("/Blue_Colour.png")', backgroundSize: "100% 100%" }}
    >
      <div className="intelitor-container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
          text="Real feedback from the families and businesses Intelitor protects."
          light
        />

        <div className="flex items-center gap-2 md:gap-4">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous testimonials"
            aria-controls="customer-testimonials"
            className="size-9 shrink-0 rounded-full bg-background shadow-sm md:size-10"
            onClick={() => api?.scrollPrev()}
          >
            <ChevronLeft />
          </Button>
          <Carousel
            id="customer-testimonials"
            className="min-w-0 flex-1"
            opts={{ align: "start", loop: true }}
            setApi={(carouselApi) => setApi(carouselApi)}
          >
            <CarouselContent className="items-stretch">
              {reviews.map((review) => (
                <CarouselItem
                  key={review.name}
                  className="flex md:basis-1/2 lg:basis-1/3"
                >
                  <article className="flex h-full min-w-0 flex-1 flex-col rounded-2xl border bg-card p-4 shadow-card sm:p-5 md:p-6">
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
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next testimonials"
            aria-controls="customer-testimonials"
            className="size-9 shrink-0 rounded-full bg-background shadow-sm md:size-10"
            onClick={() => api?.scrollNext()}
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
                onClick={() => api?.scrollTo(i)}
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
