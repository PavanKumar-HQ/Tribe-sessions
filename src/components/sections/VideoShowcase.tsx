import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Reveal } from "@/components/tribe/Reveal";

const videos = [
  {
    id: "varsity-tribe-school-lead",
    label: "Leading Finance Sessions · Varsity Tribe",
    subtitle: "Nov 14, 2026 · Pavan Kumar with @KarthikRangappa",
    src: "/videos/x-2121572276956987657-video-1.mp4",
  },
  {
    id: "ramagondanahalli",
    label: "Ramagondanahalli Finance Session",
    subtitle: "2026 School Finance Outreach Reel",
    src: "/videos/ramagondanahalli-finance-session.mp4",
  },
  {
    id: "breakfast-quiz",
    label: "Breakfast with Zerodha Tribe (Quiz)",
    subtitle: "Sep 6, 2026 · PE, VC, Finance & Quiz",
    src: "/videos/x-2096636688454078838-video-1.mp4",
  },
  {
    id: "breakfast-fun",
    label: "Breakfast with Zerodha Tribe (Moments)",
    subtitle: "Sep 6, 2026 · With Karthik Rangappa",
    src: "/videos/x-2096636688454078838-video-2.mp4",
  },
  {
    id: "meetup-nithin-1",
    label: "Tribe Meetup · Nithin & #2 Leaderboard",
    subtitle: "Jul 26, 2026 · Pavan Kumar",
    src: "/videos/x-2081385409364603345-video-1.mp4",
  },
  {
    id: "meetup-nithin-2",
    label: "Tribe Meetup · Volunteering & Insights",
    subtitle: "Jul 26, 2026 · Pavan Kumar",
    src: "/videos/x-2081385409364603345-video-2.mp4",
  },
];

export function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const current = videos[activeIdx];

  const selectVideo = (idx: number) => {
    setActiveIdx(idx);
    setIsPlaying(false);
    if (videoRef.current) videoRef.current.pause();
    if (bgVideoRef.current) bgVideoRef.current.pause();
  };

  const togglePlay = () => {
    const main = videoRef.current;
    const bg = bgVideoRef.current;
    if (main && bg) {
      if (isPlaying) {
        main.pause();
        bg.pause();
      } else {
        main.play().catch((err) => console.log("Video play interrupted:", err));
        bg.play().catch((err) => console.log("Video play interrupted:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && bgVideoRef.current) {
      const diff = Math.abs(videoRef.current.currentTime - bgVideoRef.current.currentTime);
      if (diff > 0.3) {
        bgVideoRef.current.currentTime = videoRef.current.currentTime;
      }
    }
  };

  return (
    <section className="relative py-28 sm:py-40 bg-navy/5 overflow-hidden">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky font-semibold">
            2026 in Motion
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-6xl text-foreground">
            {current.label}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-lg">{current.subtitle}</p>
        </Reveal>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {videos.map((v, idx) => (
            <button
              key={v.id}
              onClick={() => selectVideo(idx)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                idx === activeIdx
                  ? "bg-navy text-white shadow-md"
                  : "bg-white/80 text-navy hover:bg-white border border-slate-200"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex justify-center">
          <div
            className="relative overflow-hidden rounded-[2.5rem] border-4 border-navy/10 bg-black shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] group cursor-pointer aspect-[16/9] w-full max-w-4xl"
            onClick={togglePlay}
          >
            {/* Blurred Background Video */}
            <video
              key={`bg-${current.src}`}
              ref={bgVideoRef}
              src={current.src}
              className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-105 pointer-events-none"
              loop
              muted
              playsInline
            />

            {/* Sharp Foreground Video */}
            <video
              key={`fg-${current.src}`}
              ref={videoRef}
              src={current.src}
              className="relative h-full mx-auto object-contain z-10"
              loop
              muted={isMuted}
              playsInline
              onTimeUpdate={handleTimeUpdate}
            />

            {/* Custom overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/35 opacity-60 transition-opacity group-hover:opacity-80 z-20" />

            {/* Central Play/Pause Button overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-30">
              <motion.div
                initial={false}
                animate={{ scale: isPlaying ? 0.8 : 1, opacity: isPlaying ? 0 : 1 }}
                whileHover={{ scale: 1.1 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white shadow-2xl transition-all group-hover:bg-white/30"
              >
                {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
              </motion.div>
            </div>

            {/* Bottom Controls / Status Bar */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-30 pointer-events-none">
              <span className="text-xs uppercase tracking-widest text-white/70 font-semibold bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-md">
                {isPlaying ? "Playing Highlight Reel" : "Click anywhere to watch"}
              </span>

              <button
                onClick={toggleMute}
                className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 transition-colors"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
