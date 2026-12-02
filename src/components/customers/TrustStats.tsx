import { Clock, Headset, UserCheck, Gauge } from "lucide-react";
import { trustStats } from "@/data/customers";
import { SectionHeading } from "./Stars";

const icons = { clock: Clock, headset: Headset, "user-check": UserCheck, gauge: Gauge };

export function TrustStats() {
  return (
    <section id="trust" className="bg-primary/10 py-12 md:py-16">
      <div className="intelitor-container">
        <SectionHeading
          eyebrow="Why Intelitor"
          title="Security You Can Count On"
          text="Professional people, intelligent systems and proactive care working together to keep you protected."
          textClassName="lg:max-w-none lg:whitespace-nowrap"
        />
        <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustStats.map((s) => {
            const Icon = icons[s.icon];
            return (
              <div
                key={s.title}
                className="group flex h-full flex-col rounded-2xl border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:bg-primary hover:shadow-2xl"
              >
                <div className="mb-6 inline-flex self-start rounded-xl bg-primary/10 p-3 text-primary transition duration-300 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-primary-foreground group-hover:text-primary">
                  <Icon className="size-6" />
                </div>
                <p className="font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary-foreground">
                  {s.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-primary-foreground/75">
                  {s.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
