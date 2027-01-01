import { motion } from "motion/react";

export function FinalChapter() {
  return (
    <section className="relative overflow-hidden bg-darkbg py-32 sm:py-48">
      <div className="mx-auto max-w-5xl px-6 text-center">
        {[
          { t: "We passed 2026 with curiosity, community, and 18 unforgettable events.", d: 0 },
          { t: "Happy New Year 2027 — let's build smarter financial futures together.", d: 0.3 },
        ].map((line) => (
          <motion.h2
            key={line.t}
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1.1, delay: line.d, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-3xl leading-snug text-navy sm:text-5xl"
          >
            {line.t}
          </motion.h2>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-20 border-t border-border pt-8 text-center flex flex-col items-center"
        >
          <div className="font-display text-xl sm:text-2xl font-bold tracking-widest text-navy uppercase">
            ZERODHA VARSITY TRIBE · 2026 → 2027
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            65 Members · 18 Events · 600+ Students Reached · Welcome 2027.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {[
              "/photos/tribe/tribe-mega-nithin-karthik.jpg",
              "/photos/tribe/zvt-premier-league.jpg",
              "/photos/tribe/tribe-turf-karthik.jpg",
              "/photos/tribe/tribe-school-outreach.jpg",
              "/photos/tribe/tribe-cafe-meetup.jpg",
              "/photos/tribe/tribe-workshop-cohort.jpg",
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="h-20 w-32 overflow-hidden rounded-xl border border-border shadow-md"
              >
                <img
                  src={img}
                  alt="Varsity Tribe 2026 highlight"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          <p className="mt-12 text-xs text-muted-foreground/60">
            © 2027 Zerodha Varsity Tribe Community Showcase. Built with passion for practical
            financial education.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
