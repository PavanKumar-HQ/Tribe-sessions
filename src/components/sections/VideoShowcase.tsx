import { motion } from "motion/react";

const videos = [
  {
    id: "varsity-tribe-school-lead",
    title: "Leading Finance Sessions · Varsity Tribe",
    subtitle: "Nov 14, 2026 · Pavan Kumar with @KarthikRangappa",
    src: "/videos/x-2121572276956987657-video-1.mp4",
    poster: "/photos/tribe/x-2121572276956987657-video-1-thumb.jpg",
  },
  {
    id: "breakfast-quiz",
    title: "Breakfast with Zerodha Tribe · Quiz",
    subtitle: "Sep 6, 2026 · PE, VC, Finance & Quiz",
    src: "/videos/x-2096636688454078838-video-1.mp4",
    poster: "/photos/tribe/x-2096636688454078838-video-1-thumb.jpg",
  },
  {
    id: "breakfast-fun",
    title: "Breakfast with Zerodha Tribe · Moments",
    subtitle: "Sep 6, 2026 · With Karthik Rangappa",
    src: "/videos/x-2096636688454078838-video-2.mp4",
    poster: "/photos/tribe/x-2096636688454078838-video-2-thumb.jpg",
  },
  {
    id: "meetup-nithin-1",
    title: "Tribe Meetup · Nithin & #2 Leaderboard",
    subtitle: "Jul 26, 2026 · Pavan Kumar",
    src: "/videos/x-2081385409364603345-video-1.mp4",
    poster: "/photos/tribe/x-2081385409364603345-video-1-thumb.jpg",
  },
  {
    id: "meetup-nithin-2",
    title: "Tribe Meetup · Volunteering & Insights",
    subtitle: "Jul 26, 2026 · Pavan Kumar",
    src: "/videos/x-2081385409364603345-video-2.mp4",
    poster: "/photos/tribe/x-2081385409364603345-video-2-thumb.jpg",
  },
  {
    id: "ramagondanahalli",
    title: "Ramagondanahalli Finance Session",
    subtitle: "2026 School Finance Outreach Reel",
    src: "/videos/ramagondanahalli-finance-session.mp4",
    poster: "/photos/tribe/tribe-school-outreach.jpg",
  },
];

export function VideoShowcase() {
  return (
    <section className="relative py-24 sm:py-32 bg-navy/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-sm uppercase tracking-[0.3em] text-sky font-semibold">
            2026 in Motion
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-6xl text-navy">
            Tribe Videos &amp; Highlights
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Every moment from our 2026 meetups, breakfast quizzes, and school sessions—all in one
            place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((v, idx) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="relative aspect-[9/12] sm:aspect-[4/5] bg-black">
                <video
                  src={v.src}
                  poster={v.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-sky block mb-1">
                  {v.subtitle}
                </span>
                <h3 className="font-display text-xl font-bold text-navy leading-snug">{v.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
