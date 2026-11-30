"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Heart, Lock, Eye, EyeOff, Sparkles } from "lucide-react";

export default function PasswordGate() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!password.trim()) {
      setError("Masukkan password-nya dulu ya, Ferysha ♡");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Password salah. Coba lagi ya!");
        setIsLoading(false);
        return;
      }

      router.refresh();
    } catch {
      setError("Gagal terhubung ke server. Coba lagi ya.");
      setIsLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Decorative soft blobs & floating hearts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#F8DCE8]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#E9DDF8]/70 blur-3xl"
      />

      <motion.section
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md bg-[#FFF9F0]/95 backdrop-blur-md border-2 border-[#F4BFD3] rounded-3xl p-8 sm:p-10 shadow-[0_20px_50px_-12px_rgba(184,77,117,0.2)]"
      >
        {/* Washi tape top */}
        <div
          aria-hidden="true"
          className="washi-tape -top-3 left-1/2 -translate-x-1/2 -rotate-2 rounded-sm"
        />

        {/* Heart Icon */}
        <div className="flex justify-center mb-5">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-full bg-[#F8DCE8] border border-[#F4BFD3] flex items-center justify-center text-[#B84D75] shadow-inner"
          >
            <Heart className="w-8 h-8 fill-[#B84D75]" />
          </motion.div>
        </div>

        <div className="text-center space-y-2 mb-7">
          <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B84D75] font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            Secret Scrapbook
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#49343D] leading-tight">
            A Little Surprise For You
          </h1>
          <p className="text-sm sm:text-base text-[#49343D]/80">
            This little world is made just for you, Ferysha.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="surprise-password"
              className="block text-xs font-medium text-[#49343D]/75 mb-1.5 ml-1"
            >
              Masukkan kata sandi rahasia kita
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#B84D75]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="surprise-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password..."
                autoComplete="off"
                disabled={isLoading}
                className="w-full pl-10 pr-11 py-3 rounded-xl bg-white border border-[#F4BFD3] text-[#49343D] placeholder:text-[#49343D]/40 focus:outline-none focus:ring-2 focus:ring-[#B84D75]/40 focus:border-[#B84D75] transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#49343D]/50 hover:text-[#B84D75] transition p-1"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              role="alert"
              className="text-xs sm:text-sm text-[#B84D75] bg-[#F8DCE8]/70 border border-[#F4BFD3] rounded-xl px-3.5 py-2.5 text-center"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-6 rounded-xl bg-[#B84D75] hover:bg-[#9e3f63] active:scale-[0.99] text-white font-medium text-sm sm:text-base shadow-md shadow-[#B84D75]/25 transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                <span>Membuka dunia kecil kita...</span>
              </>
            ) : (
              <>
                <Heart className="w-4 h-4 fill-white" />
                <span>Unlock Your Surprise</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#49343D]/55">
          Made with love by Miaw ♡
        </p>
      </motion.section>
    </main>
  );
}
