import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";

export function Introduction() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  return (
    <section className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto min-h-[60vh] flex items-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-navy text-sm font-semibold tracking-widest uppercase mb-3">
            2026 → 2027 · The Tribe Journey
          </h2>
          <h3 className="font-display text-4xl md:text-6xl font-bold text-navy mb-6 leading-tight">
            What Zerodha Varsity Tribe Built in 2026
          </h3>
          <div className="space-y-4 text-slate-700 leading-relaxed mb-8">
            <p>
              As we step into 2027, we are looking back at a packed 2026 for the{" "}
              <strong>Zerodha Varsity Tribe</strong>—a student-only finance community for young
              people who think deeply about money, build together, and spread financial awareness.
            </p>
            <p>
              Across member-led sessions, offline meetups, writing and thought-leadership workshops,
              and open discussions—plus school outreaches like Hongirana School of Excellence with
              Pavan &amp; Komal and our 10-session school series—65 Tribe members hosted 18 events
              and reached over 600 students.
            </p>
            <p className="font-medium text-navy">
              Here is our 2026 story, the moments we captured, and the momentum we are carrying into
              2027.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onClick={toggleMute}
          className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer bg-black"
        >
          <video
            ref={videoRef}
            src="/videos/x-2096636688454078838-video-1.mp4"
            autoPlay
            loop
            muted={muted}
            playsInline
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMute();
            }}
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="absolute bottom-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md border border-white/20 hover:bg-black/80 transition-colors"
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
