import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("flex gap-0.5", className)} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn("size-4", i <= value ? "fill-star text-star" : "text-border")}
        />
      ))}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light,
  textClassName,
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
  textClassName?: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto mb-12 max-w-3xl text-center", className)}>
      {eyebrow && (
        <p className={cn("intelitor-eyebrow mb-3", light && "intelitor-eyebrow-light")}>
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-semibold leading-tight md:text-[2.5rem]",
          light ? "text-navy-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mx-auto mt-4 max-w-2xl text-base leading-relaxed",
            light ? "text-navy-foreground/75" : "text-muted-foreground",
            textClassName,
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}

export const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
