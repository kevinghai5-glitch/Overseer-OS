import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "Overseer OS — AI Life Operating System",
  description: "Your AI-powered command center for elite execution. Track missions, habits, fitness, money, and business with an AI Overseer that holds you accountable.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0B0F1A] text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
