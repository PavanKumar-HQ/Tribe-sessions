import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { feedback, type Feedback } from "@/data/content";

const themes: (Feedback["theme"] | "All")[] = [
  "All",
  "Finance",
  "Activities",
  "Confidence",
  "Engagement",
  "Learning",
  "Technology",
];

export function StudentVoices() {
  const [theme, setTheme] = useState<(typeof themes)[number]>("All");

  const filtered = useMemo(
    () => feedback.filter((f) => theme === "All" || f.theme === theme),
    [theme],
  );

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky font-semibold">
            2026 Reflections
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-6xl text-navy">
            Voices from the Tribe
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            What members, peers, and students shared across our 18 events in 2026.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {themes.map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                theme === t
                  ? "bg-navy text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:text-navy"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((f) => (
              <motion.div
                key={f.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10 shadow-sm hover:shadow-xl hover:border-sky/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="mb-8">
                  <p className="text-slate-700 leading-relaxed text-[1.05rem] italic relative pl-5 border-l-2 border-sky/40">
                    {f.quote}
                  </p>
                </div>
                <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-navy text-lg">{f.author}</h4>
                    <span className="text-sm text-slate-500">Zerodha Varsity Tribe · 2026</span>
                  </div>
                  <span className="rounded-full bg-sky/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-navy">
                    {f.theme}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
