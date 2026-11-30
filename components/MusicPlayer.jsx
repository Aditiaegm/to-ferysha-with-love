"use client";

import { useRef, useState } from "react";
import { Play, Pause, Repeat, Music2 } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLooping, setIsLooping] = useState(true);
  const [audioError, setAudioError] = useState(false);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
        setAudioError(false);
      } catch {
        setAudioError(true);
        setIsPlaying(false);
      }
    }
  }

  function toggleLoop() {
    const next = !isLooping;
    setIsLooping(next);
    if (audioRef.current) {
      audioRef.current.loop = next;
    }
  }

  return (
    <aside
      aria-label="Pemutar musik favorit"
      className="fixed bottom-4 right-4 z-40 max-w-xs w-[calc(100%-2rem)] sm:w-auto"
    >
      <audio
        ref={audioRef}
        src="/music/favorite-song.mp3"
        loop={isLooping}
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setAudioError(true);
          setIsPlaying(false);
        }}
      />

      <div className="bg-[#FFF9F0]/95 backdrop-blur-md border-2 border-[#F4BFD3] rounded-2xl px-4 py-3 shadow-[0_12px_30px_-8px_rgba(184,77,117,0.28)] flex items-center gap-3.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Jeda lagu" : "Putar lagu"}
          className="w-10 h-10 rounded-full bg-[#B84D75] hover:bg-[#9e3f63] text-white flex items-center justify-center shrink-0 shadow-sm transition cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-white" />
          ) : (
            <Play className="w-4 h-4 fill-white ml-0.5" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <Music2 className="w-3.5 h-3.5 text-[#B84D75] shrink-0" />
            <p className="font-serif text-sm font-semibold text-[#49343D] truncate">
              Kasih Putih
            </p>
          </div>
          <p className="text-xs text-[#49343D]/70 truncate">
            {audioError ? "Tambahkan public/music/favorite-song.mp3" : "Glenn Fredy"}
          </p>
        </div>

        {/* Simple Visualizer */}
        <div
          aria-hidden="true"
          className="flex items-end gap-0.5 h-5 px-1"
        >
          <span
            className={`w-1 rounded-full bg-[#B84D75] transition-all ${
              isPlaying ? "animate-eq-1" : "h-1.5 opacity-40"
            }`}
          />
          <span
            className={`w-1 rounded-full bg-[#F4BFD3] transition-all ${
              isPlaying ? "animate-eq-2" : "h-2.5 opacity-40"
            }`}
          />
          <span
            className={`w-1 rounded-full bg-[#B84D75] transition-all ${
              isPlaying ? "animate-eq-3" : "h-1.5 opacity-40"
            }`}
          />
          <span
            className={`w-1 rounded-full bg-[#F4BFD3] transition-all ${
              isPlaying ? "animate-eq-4" : "h-2 opacity-40"
            }`}
          />
        </div>

        <button
          type="button"
          onClick={toggleLoop}
          aria-label={isLooping ? "Matikan ulangi lagu" : "Ulangi lagu"}
          aria-pressed={isLooping}
          title={isLooping ? "Loop aktif" : "Loop nonaktif"}
          className={`p-1.5 rounded-lg transition cursor-pointer ${
            isLooping
              ? "text-[#B84D75] bg-[#F8DCE8]"
              : "text-[#49343D]/45 hover:text-[#49343D]"
          }`}
        >
          <Repeat className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
