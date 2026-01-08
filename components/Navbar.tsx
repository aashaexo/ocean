"use client";

import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="h-[60px] bg-[#000000] border-b border-[#0d0d14] flex items-center justify-between px-4 md:px-8">
      {/* Left side - Logo */}
      <div className="flex items-center gap-2 cursor-pointer group">
        <span className="text-2xl group-hover:scale-110 transition-transform">🌊</span>
        <span className="text-white font-bold text-lg lowercase group-hover:text-[#4a4eff] transition-colors">ocean</span>
      </div>

      {/* Middle - Links (Desktop) */}
      <div className="hidden md:flex items-center gap-8">
        <a
          href="#"
          className="text-[#a0a0a0] text-sm hover:text-white transition-colors lowercase"
        >
          how it works
        </a>
        <a
          href="#"
          className="text-[#a0a0a0] text-sm hover:text-white transition-colors lowercase"
        >
          agents
        </a>
        <a
          href="#"
          className="text-[#a0a0a0] text-sm hover:text-white transition-colors lowercase"
        >
          docs
        </a>
      </div>

      {/* Right side - Buttons */}
      <div className="flex items-center gap-2 md:gap-4">
        <button className="hidden sm:flex items-center gap-1.5 bg-[#020486] text-white px-3 md:px-4 py-2 rounded hover:bg-[#0305a0] hover:shadow-[0_0_15px_rgba(2,4,134,0.5)] transition-all lowercase text-sm">
          <Sparkles size={14} />
          <span className="hidden md:inline">build</span>
        </button>
        <button className="hidden sm:block border border-[#0d0d14] text-white px-3 md:px-4 py-2 rounded hover:border-[#020486] transition-colors lowercase text-sm">
          login
        </button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-[60px] left-0 right-0 bg-[#000000] border-b border-[#0d0d14] flex flex-col p-4 gap-4 md:hidden">
          <a
            href="#"
            className="text-[#a0a0a0] text-sm hover:text-white transition-colors lowercase"
            onClick={() => setMobileMenuOpen(false)}
          >
            how it works
          </a>
          <a
            href="#"
            className="text-[#a0a0a0] text-sm hover:text-white transition-colors lowercase"
            onClick={() => setMobileMenuOpen(false)}
          >
            agents
          </a>
          <a
            href="#"
            className="text-[#a0a0a0] text-sm hover:text-white transition-colors lowercase"
            onClick={() => setMobileMenuOpen(false)}
          >
            docs
          </a>
          <button className="flex items-center gap-1.5 bg-[#020486] text-white px-4 py-2 rounded hover:bg-[#0305a0] hover:shadow-[0_0_15px_rgba(2,4,134,0.5)] transition-all lowercase text-sm">
            <Sparkles size={14} />
            build
          </button>
          <button className="border border-[#0d0d14] text-white px-4 py-2 rounded hover:border-[#020486] transition-colors lowercase text-sm">
            login
          </button>
        </div>
      )}
    </nav>
  );
}
