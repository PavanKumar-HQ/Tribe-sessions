import { useState } from "react";
import { motion } from "motion/react";
import { timeline } from "@/data/content";

export function Timeline() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-navy/60 font-semibold">
            2026 → 2027
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-6xl text-foreground">
            Our 2026, Month by Month
          </h2>
        </div>
      </div>

      <div className="scrollbar-hide mt-14 overflow-x-auto px-6 pb-6">
        <div className="relative mx-auto flex min-w-max items-start gap-6">
          <div className="absolute left-0 right-0 top-2 h-px bg-gradient-to-r from-navy/0 via-navy/20 to-coral/0" />
          {timeline.map((t, i) => (
            <motion.button
              key={t.id}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="relative flex w-72 flex-col items-start text-left"
            >
              <div className="relative z-10 flex items-center gap-3">
                <span
                  className={`h-4 w-4 shrink-0 rounded-full border-2 transition-colors ${
                    active === i ? "border-coral bg-coral" : "border-navy/40 bg-white"
                  }`}
                />
                <span
                  className={`text-sm font-semibold transition-colors ${
                    active === i ? "text-coral" : "text-navy/70"
                  }`}
                >
                  {t.time}
                </span>
              </div>
              <div
                className={`mt-4 flex h-[200px] w-full flex-col justify-start gap-3 rounded-2xl border p-5 transition-all ${
                  active === i
                    ? "border-coral/50 bg-card shadow-md -translate-y-1"
                    : "border-border bg-card/60 hover:bg-card"
                }`}
              >
                <h3 className="font-display text-lg font-semibold leading-snug text-navy">
                  {t.title}
                </h3>
                <p
                  className={`mt-3 text-sm leading-relaxed transition-opacity ${
                    active === i ? "text-slate-700 opacity-100" : "text-muted-foreground opacity-75"
                  }`}
                >
                  {t.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
