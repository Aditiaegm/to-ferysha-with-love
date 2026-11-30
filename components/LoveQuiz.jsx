"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, CheckCircle2, XCircle, RotateCcw, Heart } from "lucide-react";

const QUESTIONS = [
  {
    question: "Kita pertama kali ketemu di mana?",
    options: ["Di sekolah", "Di kafe", "Di Instagram"],
    correct: "Di sekolah",
  },
  {
    question: "Tanggal berapa kita mulai pacaran?",
    options: ["10 Oktober 2026", "22 Oktober 2026", "22 November 2026"],
    correct: "22 Oktober 2026",
  },
  {
    question: "Lagu apa yang jadi lagu favorit kita?",
    options: [
      "Promise — Laufey",
      "From The Start — Laufey",
      "Valentine — Laufey",
    ],
    correct: "Promise — Laufey",
  },
  {
    question: "Siapa yang bikin website ini?",
    options: ["Pengagum rahasia", "Miaw", "Developer profesional"],
    correct: "Miaw",
  },
];

export default function LoveQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion?.correct;

  function handleSelect(option) {
    if (hasAnswered) return;
    setSelectedOption(option);
    if (option === currentQuestion.correct) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentIndex + 1 < QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  }

  return (
    <section id="quiz" className="py-20 px-4 sm:px-6 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 space-y-3"
      >
        <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B84D75] font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          Mini Game
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#49343D]">
          Seberapa Kenal Kamu Sama Kita?
        </h2>
        <p className="text-sm sm:text-base text-[#49343D]/75">
          Coba tebak beberapa pertanyaan kecil tentang cerita kita ♡
        </p>
      </motion.div>

      <div className="bg-white/90 backdrop-blur-sm border-2 border-[#F4BFD3] rounded-3xl p-6 sm:p-9 shadow-[0_18px_40px_-14px_rgba(184,77,117,0.2)]">
        {!isFinished ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs font-medium text-[#B84D75]">
              <span>
                Pertanyaan {currentIndex + 1} dari {QUESTIONS.length}
              </span>
              <span>Skor: {score}</span>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#49343D]">
              {currentQuestion.question}
            </h3>

            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                const isThisSelected = selectedOption === option;
                const isThisCorrect = option === currentQuestion.correct;

                let buttonStyle =
                  "bg-[#FFF9F0] border-[#F4BFD3] text-[#49343D] hover:bg-[#F8DCE8]/60";
                if (hasAnswered) {
                  if (isThisCorrect) {
                    buttonStyle =
                      "bg-emerald-50 border-emerald-400 text-emerald-900";
                  } else if (isThisSelected) {
                    buttonStyle = "bg-rose-50 border-rose-400 text-rose-900";
                  } else {
                    buttonStyle =
                      "bg-[#FFF9F0]/60 border-[#F4BFD3]/50 text-[#49343D]/50";
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelect(option)}
                    disabled={hasAnswered}
                    className={`w-full text-left px-5 py-3.5 rounded-xl border-2 font-medium text-sm sm:text-base transition flex items-center justify-between cursor-pointer disabled:cursor-default ${buttonStyle}`}
                  >
                    <span>{option}</span>
                    {hasAnswered && isThisCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {hasAnswered && isThisSelected && !isThisCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#F4BFD3]/50"
              >
                <p className="text-sm font-medium text-[#49343D]">
                  {isCorrect
                    ? "Yeay, bener! Kamu emang paling inget ♡"
                    : `Hehe hampir! Jawaban yang benar: ${currentQuestion.correct}`}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-full bg-[#B84D75] hover:bg-[#9e3f63] text-white text-sm font-medium transition cursor-pointer shrink-0"
                >
                  {currentIndex + 1 < QUESTIONS.length
                    ? "Lanjut →"
                    : "Lihat Hasil ♡"}
                </button>
              </motion.div>
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-5 py-4"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-[#F8DCE8] flex items-center justify-center text-[#B84D75]">
              <Heart className="w-8 h-8 fill-[#B84D75]" />
            </div>
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B84D75] font-semibold">
                Skor Akhir Kamu
              </p>
              <p className="font-serif text-4xl font-bold text-[#49343D]">
                {score} / {QUESTIONS.length}
              </p>
            </div>
            <p className="text-sm sm:text-base text-[#49343D]/85 max-w-md mx-auto leading-relaxed">
              Yey, selesai! Makasih udah mau main. Jangan lupa, yang bikin website
              ini sayang sama kamu. Wkwk.
            </p>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B84D75] hover:bg-[#9e3f63] text-white text-sm font-medium transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Main Lagi</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
