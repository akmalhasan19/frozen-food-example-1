"use client";

import { Search, MessageCircle } from "lucide-react";
import { STORE_NAME, generateWhatsAppGeneralLink } from "@/lib/constants";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Navbar({ searchQuery, onSearchChange }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/90 backdrop-blur-md px-4 lg:px-10 py-4 shadow-sm">
      <div className="flex items-center gap-8">
        {/* Logo */}
        <div className="flex items-center gap-1.5">
          <div className="h-12 w-12 text-[#3680f7]">
            <img src="/logo-frost-box.svg" alt="Logo" className="w-full h-full object-contain" style={{ filter: 'invert(42%) sepia(93%) saturate(1352%) hue-rotate(204deg) brightness(98%) contrast(98%)' }} />
          </div>
          <h2 className="text-xl font-black tracking-tight text-[#3680f7]">
            {STORE_NAME}
          </h2>
        </div>

        {/* Nav Links — desktop only */}
        <nav className="hidden lg:flex items-center gap-9">
          <a href="#" className="text-sm font-medium text-slate-700 hover:text-[#3680f7] transition-colors">
            Home
          </a>
          <button
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="text-sm font-medium text-slate-700 hover:text-[#3680f7] transition-colors cursor-pointer"
          >
            Produk
          </button>
          <button
            onClick={() => document.getElementById('shipping')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className="text-sm font-medium text-slate-700 hover:text-[#3680f7] transition-colors cursor-pointer"
          >
            Pengiriman
          </button>
          <a href="#footer" className="text-sm font-medium text-slate-700 hover:text-[#3680f7] transition-colors">
            Kontak
          </a>
        </nav>
      </div>

      <div className="flex flex-1 justify-end gap-4">
        {/* Search — desktop only */}
        <label className="hidden md:flex flex-col min-w-40 max-w-64">
          <div className="flex w-full items-stretch rounded-full h-10 bg-slate-100">
            <div className="text-slate-500 flex items-center justify-center pl-4 pr-2">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari produk..."
              className="flex w-full min-w-0 flex-1 rounded-r-full text-slate-900 bg-transparent h-full placeholder:text-slate-500 px-0 text-sm font-normal outline-none border-none focus:ring-0"
            />
          </div>
        </label>

        {/* WhatsApp CTA */}
        <a
          href={generateWhatsAppGeneralLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full h-10 px-5 bg-green-500 hover:bg-green-600 text-white text-sm font-bold transition-colors shadow-lg shadow-green-500/20"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline truncate">Order via WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
