"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MailOpen, Heart, Sparkles } from "lucide-react";

const LETTER_PARAGRAPHS = [
  "Hi, Ferysha!",
  "Miaw sebenarnya nggak terlalu jago bikin kata-kata kayak gini, tapi kali ini mau coba bikin sesuatu buat kamu.",
  "Miaw senang bisa kenal kamu. Awalnya cuma ketemu di sekolah, terus mulai ngobrol, sampai akhirnya sekarang kita bisa bareng-bareng.",
  "Dari awal Miaw kenal kamu, Miaw ngerasa kamu itu lucu, cantik, baik, dan orangnya nggak neko-neko. Miaw suka hal-hal sederhana dari kamu.",
  "Miaw juga masih ingat waktu kita ngobrol di jalan. Mungkin buat kamu itu obrolan biasa, tapi buat Miaw itu salah satu momen yang menyenangkan.",
  "Makasih ya sudah hadir dan jadi bagian dari hari-hari Miaw. Maaf kalau Miaw kadang suka ngeselin, banyak bercanda, atau masih ada kurangnya.",
  "Miaw juga nggak berharap hubungan kita selalu berjalan mulus. Pasti ada aja masalah atau perbedaan pendapat. Tapi semoga kita bisa saling ngerti, saling jaga, dan nggak gampang nyerah satu sama lain.",
  "Harapan Miaw sederhana aja, semoga hubungan kita bisa langgeng sampai waktu yang nggak ditentukan. Semoga kita masih bisa bikin banyak kenangan bareng ke depannya.",
  "Pokoknya, jangan bosen sama Miaw, ya wkwk.",
  "With love,",
  "Miaw ♡",
];

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="py-20 px-4 sm:px-6 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 space-y-3"
      >
        <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B84D75] font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          Love Letter
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#49343D]">
          A Little Message for You
        </h2>
        <p className="text-sm sm:text-base text-[#49343D]/75">
          Klik amplopnya untuk membaca surat kecil dari Miaw.
        </p>
      </motion.div>

      <div className="flex flex-col items-center">
        {!isOpen ? (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="group relative w-full max-w-md bg-gradient-to-br from-[#F8DCE8] to-[#F4BFD3] border-2 border-[#B84D75]/30 rounded-3xl p-10 shadow-[0_18px_40px_-12px_rgba(184,77,117,0.28)] cursor-pointer text-center space-y-4"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF9F0] flex items-center justify-center text-[#B84D75] shadow-md group-hover:scale-110 transition">
              <Mail className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <p className="font-serif text-2xl font-semibold text-[#49343D]">
                Untuk Ferysha Okta Vio
              </p>
              <p className="text-sm text-[#49343D]/80">
                Ketuk untuk membuka amplop ♡
              </p>
            </div>
          </motion.button>
        ) : (
          <AnimatePresence>
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative w-full bg-[#FFFDF9] border-2 border-[#F4BFD3] rounded-3xl p-7 sm:p-11 shadow-[0_20px_50px_-15px_rgba(184,77,117,0.22)]"
            >
              <div
                aria-hidden="true"
                className="washi-tape -top-3 left-10 -rotate-3 rounded-sm"
              />
              <div
                aria-hidden="true"
                className="washi-tape washi-tape-lavender -top-3 right-10 rotate-3 rounded-sm"
              />

              <div className="flex items-center justify-between border-b border-[#F4BFD3]/60 pb-4 mb-6">
                <div className="flex items-center gap-2 text-[#B84D75]">
                  <MailOpen className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                    From Miaw
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-[#49343D]/60 hover:text-[#B84D75] underline underline-offset-4 cursor-pointer"
                >
                  Tutup amplop
                </button>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#49343D]/90 leading-relaxed">
                {LETTER_PARAGRAPHS.map((para, idx) => {
                  const isGreeting = idx === 0;
                  const isSignature = idx === LETTER_PARAGRAPHS.length - 1;
                  return (
                    <p
                      key={idx}
                      className={
                        isGreeting
                          ? "font-serif text-xl sm:text-2xl font-semibold text-[#B84D75]"
                          : isSignature
                          ? "font-serif text-lg sm:text-xl font-semibold text-[#B84D75] pt-2"
                          : ""
                      }
                    >
                      {para}
                    </p>
                  );
                })}
              </div>

              <div className="mt-8 pt-4 border-t border-[#F4BFD3]/40 flex justify-end">
                <Heart className="w-5 h-5 text-[#B84D75] fill-[#F4BFD3]" />
              </div>
            </motion.article>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
