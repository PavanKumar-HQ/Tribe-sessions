import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, Volume2, VolumeX, SkipForward, Film } from "lucide-react";

const videos = [
  {
    id: "meetup-nithin-1",
    title: "Tribe Meetup · Nithin & #2 Leaderboard",
    subtitle: "Jul 26, 2026 · Pavan Kumar",
    duration: "0:35",
    resolution: "464×832",
    src: "/videos/x-2081385409364603345-video-1.mp4",
    poster: "/photos/tribe/x-2081385409364603345-video-1-thumb.jpg",
  },
  {
    id: "varsity-tribe-school-lead",
    title: "Leading Finance Sessions · Varsity Tribe",
    subtitle: "Nov 14, 2026 · Pavan Kumar with @KarthikRangappa",
    duration: "0:25",
    resolution: "1276×720",
    src: "/videos/x-2121572276956987657-video-1.mp4",
    poster: "/photos/tribe/x-2121572276956987657-video-1-thumb.jpg",
  },
  {
    id: "breakfast-quiz",
    title: "Breakfast with Zerodha Tribe · Quiz",
    subtitle: "Sep 6, 2026 · PE, VC, Finance & Quiz",
    duration: "0:20",
    resolution: "478×850",
    src: "/videos/x-2096636688454078838-video-1.mp4",
    poster: "/photos/tribe/x-2096636688454078838-video-1-thumb.jpg",
  },
  {
    id: "breakfast-fun",
    title: "Breakfast with Zerodha Tribe · Moments",
    subtitle: "Sep 6, 2026 · With Karthik Rangappa",
    duration: "0:11",
    resolution: "478×850",
    src: "/videos/x-2096636688454078838-video-2.mp4",
    poster: "/photos/tribe/x-2096636688454078838-video-2-thumb.jpg",
  },
  {
    id: "ig-tribe-reel",
    title: "Zerodha Varsity Tribe · Instagram Reel",
    subtitle: "2026 Highlight · @zerodhavarsity",
    duration: "0:43",
    resolution: "720×1280",
    src: "/videos/ig-dgxsd1rzzjh.mp4",
    poster: "/photos/tribe/ig-dgxsd1rzzjh.jpg",
  },
  {
    id: "ramagondanahalli",
    title: "Ramagondanahalli Finance Session",
    subtitle: "2026 School Finance Outreach Reel",
    duration: "0:49",
    resolution: "1920×1080",
    src: "/videos/ramagondanahalli-finance-session.mp4",
    poster: "/photos/tribe/tribe-school-outreach.jpg",
  },
];

export function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const current = videos[activeIdx];

  useEffect(() => {
    const main = videoRef.current;
    const bg = bgVideoRef.current;
    if (!main) return;
    main.load();
    if (bg) bg.load();
    if (isPlaying) {
      main.play().catch(() => {});
      bg?.play().catch(() => {});
    }
  }, [activeIdx, isPlaying]);

  const selectVideo = (idx: number) => {
    setActiveIdx(idx);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    setActiveIdx((prev) => (prev + 1) % videos.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    const main = videoRef.current;
    const bg = bgVideoRef.current;
    if (!main) return;
    if (isPlaying) {
      main.pause();
      bg?.pause();
      setIsPlaying(false);
    } else {
      main.play().catch(() => {});
      bg?.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const nextVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % videos.length);
    setIsPlaying(true);
  };

  return (
    <section className="relative py-24 sm:py-32 bg-navy/5 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-sky font-semibold">
            2026 in Motion · Sequential Reel
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-6xl text-navy">
            Tribe Videos &amp; Highlights
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Plays all {videos.length} videos in sequence—or click any video tile below to jump
            straight in.
          </p>
        </motion.div>

        {/* Central Sequential Cinema Player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl"
        >
          <div
            onClick={togglePlay}
            className="relative overflow-hidden rounded-[2rem] border-4 border-navy/10 bg-black shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] group cursor-pointer aspect-[16/10] w-full"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="relative h-full w-full flex items-center justify-center"
              >
                {/* Ambient blurred backdrop so portrait & landscape videos both fill cleanly without cropping */}
                <video
                  ref={bgVideoRef}
                  src={current.src}
                  poster={current.poster}
                  className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-45 scale-110 pointer-events-none"
                  muted
                  playsInline
                />

                {/* Full-resolution uncropped foreground video */}
                <video
                  ref={videoRef}
                  src={current.src}
                  poster={current.poster}
                  className="relative z-10 max-h-full max-w-full object-contain"
                  muted={isMuted}
                  playsInline
                  onEnded={handleEnded}
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 z-20 pointer-events-none" />

            {/* Top Now-Playing Badge */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
              <span className="inline-flex items-center gap-2 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md border border-white/15">
                <Film size={13} className="text-sky" />
                {activeIdx + 1} / {videos.length} · {current.title}
              </span>
              <span className="rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-md border border-white/15">
                {current.resolution}
              </span>
            </div>

            {/* Center Play/Pause */}
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <motion.div
                initial={false}
                animate={{ scale: isPlaying ? 0.85 : 1, opacity: isPlaying ? 0 : 1 }}
                whileHover={{ scale: 1.1 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white shadow-2xl transition-all group-hover:opacity-100"
              >
                {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
              </motion.div>
            </div>

            {/* Bottom Bar */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-30">
              <div className="pointer-events-none">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky">
                  {current.subtitle}
                </p>
                <p className="text-sm font-bold text-white">{current.title}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={nextVideo}
                  className="flex h-10 items-center gap-1.5 rounded-full bg-black/55 px-3.5 text-xs font-semibold text-white backdrop-blur-md border border-white/20 hover:bg-black/80 transition-colors"
                >
                  Next <SkipForward size={14} />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 transition-colors"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Visible Video Tiles */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {videos.map((v, idx) => {
            const active = idx === activeIdx;
            return (
              <motion.button
                key={v.id}
                type="button"
                onClick={() => selectVideo(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative overflow-hidden rounded-2xl border text-left transition-all ${
                  active
                    ? "border-sky bg-white shadow-xl ring-2 ring-sky/40"
                    : "border-slate-200 bg-white/80 hover:bg-white hover:shadow-lg"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <img
                    src={v.poster}
                    alt={v.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute top-2 left-2 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                    #{idx + 1} · {v.duration}
                  </span>
                  {active ? (
                    <motion.span
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="absolute bottom-2 right-2 rounded-full bg-sky px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy"
                    >
                      Playing
                    </motion.span>
                  ) : (
                    <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-navy shadow">
                      <Play size={12} className="ml-0.5" />
                    </span>
                  )}
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-semibold text-sky line-clamp-1">{v.subtitle}</p>
                  <h3 className="mt-1 font-display text-sm font-bold text-navy line-clamp-2 leading-snug">
                    {v.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
