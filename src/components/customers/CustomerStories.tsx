import { useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, MapPin, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { featuredStory, stories, type Story, type StoryCategory } from "@/data/customers";
import { SectionHeading } from "./Stars";
import { cn } from "@/lib/utils";

const filters: ("All Stories" | StoryCategory)[] = [
  "All Stories",
  "Villas",
  "Apartments",
  "Businesses",
];

const PAGE_SIZE = 6;
const FEATURED_STORY_TITLE = "A Safer, Smarter Security Experience";

type PageItem = number | "dots";

function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 3) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 2) {
    return [1, 2, 3, "dots"];
  }
  if (currentPage >= totalPages - 1) {
    return ["dots", totalPages - 2, totalPages - 1, totalPages];
  }
  return ["dots", currentPage - 1, currentPage, currentPage + 1, "dots"];
}

export function CustomerStories() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Stories");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<Story | null>(null);
  const filtered =
    filter === "All Stories" ? stories : stories.filter((s) => s.category === filter);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const shown = filtered.slice(start, start + PAGE_SIZE);
  const pageItems = getPageItems(currentPage, totalPages);
  const f = featuredStory;

  const changeFilter = (next: (typeof filters)[number]) => {
    setFilter(next);
    setPage(1);
  };

  const goToPage = (next: number) => {
    const target = Math.min(Math.max(1, next), totalPages);
    if (target === currentPage) return;
    setPage(target);
    document.getElementById("story-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="stories" className="bg-primary/15 py-12 md:py-16">
      <div className="intelitor-container">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Real Customers. Real Security Experiences."
          text="Explore how Intelitor supports different properties and security requirements."
          className="mb-6"
        />

        <article className="mb-12 grid overflow-hidden rounded-3xl border bg-card shadow-xl lg:min-h-[460px] lg:grid-cols-2">
          <img
            src={f.image}
            alt="Featured customer villa"
            width={1200}
            height={800}
            className="h-full min-h-72 w-full object-cover lg:min-h-[460px]"
          />
          <div className="p-8 md:p-10">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success px-3 py-1 text-xs font-semibold text-primary-foreground">
                <Star className="size-3.5 fill-star text-star" aria-hidden="true" /> Featured
              </span>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {f.serviceTag ?? "#service tag"}
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight md:text-3xl">
              {FEATURED_STORY_TITLE}
            </h3>
            <p className="mt-3 text-muted-foreground">
              Discover how Intelitor helped {f.customer} strengthen security at their{" "}
              {f.propertyType} in {f.location}.
            </p>
            <p className="mt-4 rounded-xl bg-primary/5 p-4 text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Measurable result: </span>
              {f.measurableResult ?? "Awaiting verified customer data."}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-destructive/5 p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-destructive/10 hover:shadow-lg hover:ring-1 hover:ring-destructive/20 active:-translate-y-0.5 active:bg-destructive/10 active:shadow-md">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-destructive">
                  Before Intelitor
                </p>
                <ul className="space-y-2 text-sm">
                  {f.before.map((b) => (
                    <li key={b} className="flex gap-2">
                      <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-primary/5 p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-primary/10 hover:shadow-lg hover:ring-1 hover:ring-primary/20 active:-translate-y-0.5 active:bg-primary/10 active:shadow-md">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-primary">
                  After Intelitor
                </p>
                <ul className="space-y-2 text-sm">
                  {f.after.map((a) => (
                    <li key={a} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Button
              className="mt-7 h-auto min-h-11 max-w-full whitespace-normal px-6 text-left font-semibold"
              aria-label={`Read story: ${FEATURED_STORY_TITLE}`}
              onClick={() => setOpen(stories[0] ?? null)}
            >
              {FEATURED_STORY_TITLE} <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </article>

        <div role="tablist" className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => changeFilter(c)}
              className={cn(
                "rounded-full border px-5 py-2 text-sm font-semibold transition",
                filter === c
                  ? "border-primary bg-primary text-primary-foreground shadow-glow"
                  : "bg-card text-foreground hover:border-primary hover:text-primary",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div id="story-grid" className="scroll-mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((s) => (
            <article
              key={s.id}
              className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  width={1200}
                  height={800}
                  className="aspect-[2/1] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-navy-foreground backdrop-blur-sm">
                    {s.category}
                  </span>
                  <span className="rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
                    {s.serviceTag ?? "#service tag"}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-lg font-bold">{s.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3.5" />
                  {s.location}
                </p>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
                  {s.excerpt}
                </p>
                <p className="mt-3 rounded-lg bg-primary/5 p-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Measurable result: </span>
                  {s.measurableResult ?? "Awaiting verified customer data."}
                </p>
                <Button
                  variant="link"
                  className="mt-3 h-auto max-w-full self-start whitespace-normal p-0 text-left font-semibold"
                  aria-label={`Read story: ${s.name}`}
                  onClick={() => setOpen(s)}
                >
                  {s.name} <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              Showing {start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length} stories
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous page"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
              >
                <ChevronLeft />
              </Button>
              {pageItems.map((p, i) =>
                p === "dots" ? (
                  <span
                    key={`dots-${i}`}
                    aria-hidden="true"
                    className="px-1 text-sm font-semibold text-muted-foreground"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    type="button"
                    aria-label={`Go to page ${p}`}
                    aria-current={currentPage === p ? "page" : undefined}
                    onClick={() => goToPage(p)}
                    className={cn(
                      "h-9 min-w-9 rounded-md border px-3 text-sm font-semibold transition",
                      currentPage === p
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-card text-foreground hover:border-primary hover:text-primary",
                    )}
                  >
                    {p}
                  </button>
                ),
              )}
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next page"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
        )}
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="h-[80vh] max-h-[90vh] w-[90vw] max-w-none overflow-y-auto p-0 sm:h-[70vh] sm:w-[80vw] lg:h-[70vh] lg:w-[60vw]">
          {open && (
            <>
              <div className="flex h-[32vh] min-h-40 items-center justify-center bg-primary/10">
                <img
                  src={open.image}
                  alt={open.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="p-6 pt-2">
                <DialogHeader>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {open.category}
                  </p>
                  <DialogTitle className="font-display text-2xl">{open.name}</DialogTitle>
                  <DialogDescription className="flex items-center gap-1">
                    <MapPin className="size-3.5" />
                    {open.location}
                  </DialogDescription>
                  <p className="text-xs font-semibold text-primary">
                    {open.serviceTag ?? "#service tag"}
                  </p>
                </DialogHeader>
                <p className="mt-4 rounded-lg bg-primary/5 p-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Measurable result: </span>
                  {open.measurableResult ?? "Awaiting verified customer data."}
                </p>
                <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {open.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
