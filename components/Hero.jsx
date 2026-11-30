"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Heart, Sparkles, ArrowDown, Camera } from "lucide-react";

const FLOATING_HEARTS = [
  { left: "8%", delay: "0s", size: "w-4 h-4" },
  { left: "22%", delay: "1.4s", size: "w-5 h-5" },
  { left: "78%", delay: "0.8s", size: "w-4 h-4" },
  { left: "90%", delay: "2.2s", size: "w-6 h-6" },
  { left: "48%", delay: "3.1s", size: "w-3.5 h-3.5" },
];

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center px-4 sm:px-6 pt-16 pb-20 overflow-hidden"
    >
      {/* Floating Hearts */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_HEARTS.map((item, idx) => (
          <Heart
            key={idx}
            style={{ left: item.left, bottom: "12%", animationDelay: item.delay }}
            className={`absolute ${item.size} text-[#B84D75]/35 fill-[#F4BFD3]/50 animate-float-heart`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 text-center lg:text-left space-y-5"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8DCE8]/90 border border-[#F4BFD3] text-[#B84D75] text-xs sm:text-sm font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>A Little World Made By Miaw</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#49343D] leading-[1.12]">
            To Ferysha,{" "}
            <span className="text-[#B84D75] italic font-normal">With Love.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#49343D]/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Website kecil ini Miaw buat khusus buat kamu. Isinya beberapa cerita,
            foto, dan hal-hal kecil tentang kita. Semoga kamu suka, ya.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <a
              href="#memories"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B84D75] hover:bg-[#9e3f63] text-white font-medium text-sm sm:text-base shadow-lg shadow-[#B84D75]/25 transition hover:-translate-y-0.5"
            >
              <span>Yuk, Lihat!</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Polaroid Couple Photo */}
        <motion.div
          initial={{ opacity: 0, rotate: 4, scale: 0.94 }}
          animate={{ opacity: 1, rotate: 2, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-72 sm:w-80 animate-gentle-bob">
            {/* Washi tape */}
            <div
              aria-hidden="true"
              className="washi-tape -top-3 left-6 -rotate-6 rounded-sm"
            />
            <div
              aria-hidden="true"
              className="washi-tape washi-tape-lavender -top-3 right-6 rotate-6 rounded-sm"
            />

            <div className="polaroid">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#F8DCE8]/60 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src="/images/hero-couple.jpg"
                    alt="Miaw dan Ferysha"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-6 text-[#B84D75]/80 space-y-2">
                    <Camera className="w-10 h-10 stroke-[1.5]" />
                    <p className="font-serif text-base font-medium text-[#49343D]">
                      Miaw &amp; Ferysha
                    </p>
                    <p className="text-xs text-[#49343D]/60">
                      Tambahkan foto favorit kalian di{" "}
                      <code className="bg-white/70 px-1.5 py-0.5 rounded">
                        public/images/hero-couple.jpg
                      </code>
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-3 text-center">
                <p className="font-serif text-base text-[#49343D]">
                  22 Oktober 2026 ♡
                </p>
                <p className="text-xs text-[#49343D]/60">
                  Our little favorite chapter
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
