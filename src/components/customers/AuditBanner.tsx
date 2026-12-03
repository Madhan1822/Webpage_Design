import { cn } from "@/lib/utils";

export function AuditBanner({ className }: { className?: string }) {
  return (
    <section className={cn("bg-primary/10 py-4 md:py-5", className)}>
      <div className="mx-auto w-[95%] max-w-[1805px]">
        <img
          src="/audit-banner.png"
          alt="Offer 2026: Save 15%. Get a quote, contact us, or start your security journey."
          className="block h-auto w-full rounded-[18px] shadow-[0_20px_36px_-14px_rgba(23,60,117,0.45)]"
        />
      </div>
    </section>
  );
}
