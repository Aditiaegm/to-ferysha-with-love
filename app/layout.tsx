import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "To Ferysha, With Love ♡",
  description:
    "A little digital scrapbook made by Miaw for Ferysha Okta Vio. From strangers at school to my favorite person.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen antialiased bg-[#FFF9F0] text-[#49343D] selection:bg-[#F4BFD3] selection:text-[#49343D]">
        {children}
      </body>
    </html>
  );
}
