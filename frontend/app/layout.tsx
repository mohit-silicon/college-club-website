import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EliteElectra | Campus Tech & Innovation Club",
  description: "Official portal for EliteElectra - The Premier Technology & Innovation Club. Explore events, workshops, projects, and connect with fellow developers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#0B0B2B] text-slate-100 antialiased relative selection:bg-cyan-500 selection:text-black">
        {/* Global Animated Circuit Grid Background */}
        <div className="fixed inset-0 circuit-bg opacity-30 pointer-events-none z-0" />

        {/* Ambient Radial Glow Lighting */}
        <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none z-0" />
        <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none z-0" />

        {/* Cyber Glass Navbar */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0B0B2B]/85 border-b border-[#00BFFF]/20 shadow-lg shadow-black/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between relative z-10">
            {/* Logo Badge */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00BFFF] to-[#00FFFF] flex items-center justify-center text-slate-950 font-black text-xl shadow-[0_0_15px_rgba(0,191,255,0.6)] font-tech">
                ⚡
              </div>
              <div>
                <span className="font-extrabold text-lg tracking-wider font-tech gradient-text block">
                  ELITEELECTRA
                </span>
                <span className="text-[10px] tracking-widest uppercase text-cyan-400 font-semibold block leading-none">
                  Circuit & Tech Chapter
                </span>
              </div>
            </div>

            {/* Nav Links */}
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
              <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
              <a href="#events" className="hover:text-cyan-400 transition-colors">Events</a>
              <a href="#gallery" className="hover:text-cyan-400 transition-colors">Gallery</a>
              <a href="#team" className="hover:text-cyan-400 transition-colors">Team</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
              <a href="#ai-assistant" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00FFFF]"></span>
                Claude AI Guide
              </a>
              <a
                href="#join"
                className="bg-gradient-to-r from-[#00BFFF] to-[#00FFFF] text-slate-950 hover:opacity-95 font-bold px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(0,191,255,0.5)] hover:shadow-[0_0_25px_rgba(0,255,255,0.7)] transition-all text-xs tracking-wider uppercase font-tech"
              >
                Join Club
              </a>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow relative z-10">{children}</main>

        {/* Futuristic Footer */}
        <footer className="relative z-10 bg-[#080820] text-slate-400 py-12 border-t border-[#00BFFF]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00BFFF] to-[#00FFFF] flex items-center justify-center text-slate-950 font-black text-sm font-tech">
                ⚡
              </div>
              <span className="text-white font-bold text-base font-tech tracking-wider">ELITEELECTRA</span>
            </div>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} EliteElectra. Cyberpunk & Circuit Architecture with Next.js, Java & Claude.
            </p>
            <div className="flex space-x-6 text-xs font-semibold text-cyan-400">
              <a href="#about" className="hover:text-white transition">About</a>
              <a href="#events" className="hover:text-white transition">Events</a>
              <a href="#gallery" className="hover:text-white transition">Gallery</a>
              <a href="#team" className="hover:text-white transition">Team</a>
              <a href="#contact" className="hover:text-white transition">Contact</a>
              <a href="#join" className="hover:text-white transition">Membership</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
