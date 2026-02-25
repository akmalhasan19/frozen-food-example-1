"use client";

import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import {
  PRODUCTS,
  CATEGORIES,
  type Category,
  STORE_NAME,
  generateWhatsAppGeneralLink,
} from "@/lib/constants";
import { MessageCircle } from "lucide-react";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import { useStaggerReveal, useScrollReveal } from "@/hooks/useScrollReveal";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("Semua");

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "Semua" || product.category === activeCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const headerReveal = useScrollReveal(0.1);
  const { containerRef: productsRef, visibleItems: visibleProducts } =
    useStaggerReveal(filteredProducts.length, 0.02, 100);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#f5f7f8]">
      {/* Navbar */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 bg-white/90 backdrop-blur-md px-4 lg:px-10 py-4 shadow-sm">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5">
            <div className="h-12 w-12 text-[#3680f7]">
              <img
                src="/logo-frost-box.svg"
                alt="Logo"
                className="w-full h-full object-contain"
                style={{
                  filter:
                    "invert(42%) sepia(93%) saturate(1352%) hue-rotate(204deg) brightness(98%) contrast(98%)",
                }}
              />
            </div>
            <h2 className="text-xl font-black tracking-tight text-[#3680f7]">
              {STORE_NAME}
            </h2>
          </Link>

          {/* Nav Links — desktop only */}
          <nav className="hidden lg:flex items-center gap-9">
            <Link
              href="/"
              className="text-sm font-medium text-slate-700 hover:text-[#3680f7] transition-colors"
            >
              Home
            </Link>
            <span className="text-sm font-semibold text-[#3680f7]">
              Semua Produk
            </span>
            <Link
              href="/#shipping"
              className="text-sm font-medium text-slate-700 hover:text-[#3680f7] transition-colors"
            >
              Pengiriman
            </Link>
            <Link
              href="/#footer"
              className="text-sm font-medium text-slate-700 hover:text-[#3680f7] transition-colors"
            >
              Kontak
            </Link>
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
                onChange={(e) => setSearchQuery(e.target.value)}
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
            <span className="hidden sm:inline truncate">
              Order via WhatsApp
            </span>
          </a>
        </div>
      </header>

      <main className="flex-1 flex justify-center py-6 w-full">
        <div className="flex flex-col w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 gap-6">
          {/* Back button + Page Title */}
          <div className="animate-fade-up flex flex-col gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#3680f7] transition-colors w-fit"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-slate-900">
                Semua Produk
              </h1>
              <p className="mt-2 text-sm md:text-base text-slate-500">
                Jelajahi {PRODUCTS.length} produk makanan beku premium kami
              </p>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="animate-fade-up-delay-1 sticky top-[73px] z-40 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 py-4 bg-[#f5f7f8]/80 backdrop-blur-lg border-y border-slate-200/50">
            {/* Mobile search */}
            <div className="mb-3 md:hidden">
              <div className="flex w-full items-stretch rounded-full h-10 bg-white border border-slate-200">
                <div className="text-slate-400 flex items-center justify-center pl-4 pr-2">
                  <Search className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari produk..."
                  className="flex w-full min-w-0 flex-1 rounded-r-full text-slate-900 bg-transparent h-full placeholder:text-slate-500 px-0 text-sm font-normal outline-none border-none focus:ring-0"
                />
              </div>
            </div>
            <CategoryFilter
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          {/* Section Header with count */}
          <div
            ref={headerReveal.ref}
            className={`flex items-center justify-between px-1 transition-all duration-700 ease-out ${
              headerReveal.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-sm text-slate-500 font-medium">
              Menampilkan{" "}
              <span className="text-slate-900 font-bold">
                {filteredProducts.length}
              </span>{" "}
              produk
              {activeCategory !== "Semua" && (
                <span>
                  {" "}
                  dalam kategori{" "}
                  <span className="text-[#3680f7] font-bold">
                    {activeCategory}
                  </span>
                </span>
              )}
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div
              ref={productsRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 pb-8"
            >
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={`transition-all duration-600 ease-out ${
                    visibleProducts[index]
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  }`}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center text-slate-400">
              <Search className="mb-4 h-16 w-16" />
              <p className="text-lg font-semibold text-slate-500">
                Produk tidak ditemukan
              </p>
              <p className="mt-1 text-sm">
                Coba kata kunci lain atau pilih kategori berbeda.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 mt-4">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="h-6 w-6">
              <img
                src="/logo-frost-box.svg"
                alt="Logo"
                className="w-full h-full object-contain"
                style={{
                  filter:
                    "invert(42%) sepia(93%) saturate(1352%) hue-rotate(204deg) brightness(98%) contrast(98%)",
                }}
              />
            </div>
            <span className="text-sm font-bold text-[#3680f7]">
              {STORE_NAME}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {STORE_NAME}. Semua hak
            dilindungi.
          </p>
        </div>
      </footer>

    </div>
  );
}
