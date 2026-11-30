import { Suspense } from "react";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifyAuthToken } from "@/lib/auth";
import PasswordGate from "@/components/PasswordGate";
import Hero from "@/components/Hero";
import Memories from "@/components/Memories";
import Timeline from "@/components/Timeline";
import LoveLetter from "@/components/LoveLetter";
import LoveQuiz from "@/components/LoveQuiz";
import SecretMessage from "@/components/SecretMessage";
import MusicPlayer from "@/components/MusicPlayer";

async function SurpriseContent() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const isUnlocked = verifyAuthToken(token);

  if (!isUnlocked) {
    return <PasswordGate />;
  }

  return (
    <div className="relative min-h-screen pb-24">
      <main>
        <Hero />
        <Memories />
        <Timeline />
        <LoveLetter />
        <LoveQuiz />
        <SecretMessage />
      </main>

      <footer className="py-8 px-4 text-center text-xs text-[#49343D]/60">
        <p>Made with all my love for Ferysha Okta Vio — From Miaw ♡</p>
      </footer>

      <MusicPlayer />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FFF9F0] text-[#B84D75] text-sm">
          Membuka scrapbook... ♡
        </div>
      }
    >
      <SurpriseContent />
    </Suspense>
  );
}
