"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, X, Heart, Sparkles } from "lucide-react";

const MEMORIES = [
  {
    id: 1,
    src: "/images/memory-1.jpg",
    caption: "Salah satu foto favorit Miaw.",
    date: "School Days",
    rotate: "-rotate-2",
  },
  {
    id: 2,
    src: "/images/memory-2.jpg",
    caption: "Hari itu seru banget.",
    date: "On The Road",
    rotate: "rotate-1",
  },
  {
    id: 3,
    src: "/images/memory-3.jpg",
    caption: "Simpan di sini biar nggak lupa.",
    date: "Just You",
    rotate: "-rotate-1",
  },
  {
    id: 4,
    src: "/images/memory-4.jpg",
    caption: "Kita banget, sih.",
    date: "22 Okt 2026",
    rotate: "rotate-2",
  },
  {
    id: 5,
    src: "/images/memory-5.jpg",
    caption: "Simpan di sini biar nggak lupa.",
    date: "Our Song",
    rotate: "-rotate-2",
  },
  {
    id: 6,
    src: "/images/memory-6.jpg",
    caption: "Salah satu foto favorit Miaw.",
    date: "Us",
    rotate: "rotate-1",
  },
];

function MemoryCard({ item, onSelect }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect({ ...item, imgError })}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`group relative text-left polaroid ${item.rotate} hover:rotate-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B84D75]/50`}
    >
      <div
        aria-hidden="true"
        className="washi-tape -top-3 left-1/2 -translate-x-1/2 rotate-1 rounded-sm"
      />

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F8DCE8]/50 flex items-center justify-center">
        {!imgError ? (
          <img
            src={item.src}
            alt={item.caption}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-4 text-[#B84D75]/75 space-y-1.5">
            <Camera className="w-8 h-8 stroke-[1.5]" />
            <span className="text-xs font-medium text-[#49343D]/70">
              Placeholder Foto #{item.id}
            </span>
            <span className="text-[11px] text-[#49343D]/50">
              {item.src}
            </span>
          </div>
        )}
      </div>

      <div className="pt-3 space-y-1">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B84D75] font-medium">
          <span>{item.date}</span>
          <Heart className="w-3 h-3 fill-[#F4BFD3] text-[#B84D75]" />
        </div>
        <p className="text-sm text-[#49343D] leading-snug">{item.caption}</p>
      </div>
    </motion.button>
  );
}

export default function Memories() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="memories" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14 space-y-3"
      >
        <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B84D75] font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          Scrapbook Gallery
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#49343D]">
          Some Memories of Us
        </h2>
        <p className="text-sm sm:text-base text-[#49343D]/80">
          Beberapa foto dan momen yang sayang kalau cuma disimpan di galeri.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {MEMORIES.map((item) => (
          <MemoryCard key={item.id} item={item} onSelect={setSelected} />
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Detail foto kenangan"
            className="fixed inset-0 z-50 bg-[#49343D]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white p-4 sm:p-5 rounded-xl shadow-2xl border border-[#F4BFD3]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup lightbox"
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#B84D75] text-white flex items-center justify-center shadow-md hover:bg-[#9e3f63] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-[#F8DCE8]/50 flex items-center justify-center">
                {!selected.imgError ? (
                  <img
                    src={selected.src}
                    alt={selected.caption}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-6 text-[#B84D75]/80 space-y-2">
                    <Camera className="w-12 h-12 stroke-[1.5]" />
                    <p className="font-serif text-lg text-[#49343D]">
                      Belum ada foto di sini
                    </p>
                    <p className="text-xs text-[#49343D]/65">
                      Simpan foto kalian di <code>public{selected.src}</code> untuk
                      menampilkannya di sini.
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 text-center space-y-1">
                <p className="text-xs uppercase tracking-widest text-[#B84D75] font-medium">
                  {selected.date}
                </p>
                <p className="font-serif text-lg text-[#49343D]">
                  {selected.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
