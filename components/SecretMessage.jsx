"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gift, Heart, Sparkles } from "lucide-react";

const SECRET_LINES = [
  "Eh, sebelum selesai, Miaw cuma mau bilang makasih karena sudah jadi bagian dari hidup Miaw.",
  "Miaw senang bisa kenal kamu dan menjalani hubungan ini bareng kamu.",
  "Semoga kita bisa terus bareng, saling ngerti, saling dukung, dan melewati banyak hal bersama.",
  "Miaw nggak tahu hubungan ini bakal berjalan sampai kapan, tapi Miaw berharap bisa selama mungkin, bahkan sampai waktu yang nggak ditentukan.",
  "Jaga diri baik-baik, jangan lupa bahagia, dan jangan terlalu sering ngambek ya wkwk.",
  "Love you, Ferysha.",
  "— Miaw ♡",
];

const SPARKLES = [
  { top: "10%", left: "12%", delay: 0 },
  { top: "18%", right: "14%", delay: 0.15 },
  { top: "45%", left: "6%", delay: 0.25 },
  { top: "50%", right: "8%", delay: 0.35 },
  { bottom: "15%", left: "18%", delay: 0.2 },
  { bottom: "12%", right: "16%", delay: 0.3 },
];

export default function SecretMessage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="surprise"
      className="py-20 px-4 sm:px-6 max-w-3xl mx-auto text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="space-y-3 mb-10"
      >
        <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B84D75] font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          One Last Surprise
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#49343D]">
          Before You Leave...
        </h2>
      </motion.div>

      {!isOpen ? (
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#B84D75] hover:bg-[#9e3f63] text-white font-medium text-base shadow-lg shadow-[#B84D75]/30 transition cursor-pointer"
        >
          <Gift className="w-5 h-5" />
          <span>Open Your Little Surprise</span>
        </motion.button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative bg-gradient-to-b from-[#FFFDF9] to-[#F8DCE8]/45 border-2 border-[#F4BFD3] rounded-3xl p-8 sm:p-12 shadow-[0_24px_60px_-15px_rgba(184,77,117,0.28)] text-left overflow-hidden"
          >
            {/* Sparkle & Heart burst */}
            <div aria-hidden="true" className="pointer-events-none">
              {SPARKLES.map((pos, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0.7] }}
                  transition={{ duration: 0.8, delay: pos.delay }}
                  style={pos}
                  className="absolute text-[#B84D75]/50"
                >
                  {idx % 2 === 0 ? (
                    <Heart className="w-4 h-4 fill-[#F4BFD3]" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                </motion.div>
              ))}
            </div>

            <div className="relative z-10 space-y-4 text-sm sm:text-base text-[#49343D]/90 leading-relaxed">
              {SECRET_LINES.map((line, idx) => {
                const isTitle = idx === 0;
                const isSign = idx === SECRET_LINES.length - 1;
                return (
                  <p
                    key={idx}
                    className={
                      isTitle
                        ? "font-serif text-2xl sm:text-3xl font-bold text-[#B84D75] text-center pb-2"
                        : isSign
                        ? "font-serif text-xl font-semibold text-[#B84D75] pt-2 text-right"
                        : ""
                    }
                  >
                    {line}
                  </p>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
}
