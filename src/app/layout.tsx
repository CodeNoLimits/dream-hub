import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Dream Hub | Nano Banana Enterprise",
  description: "The Universal Luxury Interface for your Digital Empire.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased min-h-screen text-white overflow-x-hidden selection:bg-nano-gold selection:text-black`}>
        {/* Background Layer */}
        <div className="fixed inset-0 z-[-1]">
             <Image
                src="/background.png"
                alt="Nano Banana Luxury Background"
                fill
                className="object-cover opacity-40 mix-blend-overlay"
                quality={100}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90" />
        </div>

        {/* Noise Texture */}
         <div className="fixed inset-0 z-[-1] opacity-[0.03] pointer-events-none mix-blend-overlay"
             style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}>
         </div>

        <Navbar />

        <main className="relative z-10 min-h-screen flex flex-col pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
