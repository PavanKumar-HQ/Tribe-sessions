import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX, Music } from "lucide-react";

export function MusicPlayer({ ready = true }: { ready?: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setPlaying(true);
        })
        .catch(() => {
          setPlaying(false);
        });
    };

    tryPlay();

    const onFirstInteraction = () => {
      if (audio.paused) {
        tryPlay();
      }
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };

    window.addEventListener("pointerdown", onFirstInteraction, { once: true });
    window.addEventListener("keydown", onFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };
  }, [ready]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/tribe-theme.m4a" loop preload="auto" />
      <motion.button
        type="button"
        onClick={toggle}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        aria-label={playing ? "Pause background music" : "Play background music"}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-navy/90 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md border border-white/15 hover:bg-navy transition-colors"
      >
        <Music size={14} className="text-sky" />
        <span>{playing ? "Playing" : "Play Song"}</span>
        {playing ? <Volume2 size={15} className="text-sky" /> : <VolumeX size={15} />}
      </motion.button>
    </>
  );
}
