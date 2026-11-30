"use client";

import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";

const STORY_STEPS = [
  {
    label: "1. THE FIRST MEETING",
    title: "The First Meeting",
    description:
      "Awalnya kita ketemu di sekolah. Waktu itu belum kepikiran kalau akhirnya kita bakal sampai di titik ini.",
  },
  {
    label: "2. MY FIRST IMPRESSION",
    title: "My First Impression",
    description:
      "Pertama kali kenal, menurut Miaw kamu itu lucu, cantik, baik, dan nggak neko-neko. Pokoknya orangnya asik.",
  },
  {
    label: "3. THAT LITTLE CONVERSATION",
    title: "That Little Conversation",
    description:
      "Miaw masih ingat waktu kita ngobrol di jalan. Obrolannya mungkin biasa aja, tapi entah kenapa jadi salah satu momen yang diingat sampai sekarang.",
  },
  {
    label: "4. OCTOBER 22, 2026",
    title: "October 22, 2026",
    description:
      "Ini tanggal kita mulai pacaran. Semoga ke depannya banyak hal baik yang bisa kita lewati bareng.",
  },
  {
    label: "5. WHAT'S NEXT?",
    title: "What's Next?",
    description:
      "Nggak tahu nanti bakal ada cerita apa lagi, tapi semoga kita tetap bareng dan bisa terus saling ngerti.",
  },
];

export default function Timeline() {
  return (
    <section id="story" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-xl mx-auto mb-16 space-y-3"
      >
        <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B84D75] font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          Our Little Story
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#49343D]">
          How It Started
        </h2>
        <p className="text-sm sm:text-base text-[#49343D]/80">
          Cerita singkat dari awal ketemu sampai jadi kita sekarang.
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical connecting line */}
        <div
          aria-hidden="true"
          className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F4BFD3] via-[#B84D75]/50 to-[#E9DDF8] sm:-translate-x-1/2"
        />

        <div className="space-y-12">
          {STORY_STEPS.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`relative flex items-start sm:items-center ${
                  isEven ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Heart / Dot Marker */}
                <div
                  aria-hidden="true"
                  className="absolute left-5 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#FFF9F0] border-2 border-[#B84D75] flex items-center justify-center shadow-sm z-10"
                >
                  <Heart className="w-4 h-4 text-[#B84D75] fill-[#F4BFD3]" />
                </div>

                {/* Content Card */}
                <div
                  className={`ml-14 sm:ml-0 sm:w-[calc(50%-2.25rem)] ${
                    isEven ? "sm:pr-2 sm:text-right" : "sm:pl-2 sm:text-left"
                  }`}
                >
                  <div className="bg-white/85 backdrop-blur-sm border border-[#F4BFD3]/80 rounded-2xl p-6 shadow-[0_10px_28px_-10px_rgba(184,77,117,0.16)] hover:shadow-[0_14px_32px_-10px_rgba(184,77,117,0.25)] transition">
                    <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B84D75] bg-[#F8DCE8]/70 px-3 py-1 rounded-full mb-2.5">
                      {step.label}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#49343D] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#49343D]/80 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
