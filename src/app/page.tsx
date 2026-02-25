"use client";

import { useState } from "react";
import Link from "next/link";
import { PackageSearch, ArrowRight, Search, CreditCard, Wallet, Landmark } from "lucide-react";
import { PRODUCTS, type Category, STORE_NAME, WHATSAPP_NUMBER } from "@/lib/constants";
import Navbar from "@/components/Navbar";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import ShippingEstimator from "@/components/ShippingEstimator";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDH_QxIOplr0V4BU14WIrfDWeJrght26GPUgu7ev2Q0tOV3sgVNJJU-zmIfNCa9QC194xVhmX2ctfZLmkkRcBTImLBLKyoj3KTQCd2kAD0HtSjWAg6hOCLvEH3-_eTdKzDo2TBOaI22Vz_cgKoCtpzU1eVB4Ev-bF1PVT9qVSbUzPke0LjaThuhYfpyTE-ovMt8jw5_SZGx1LQIL0VBqDPz_7tFhg4u694ZKXEtDbQlawT8gS-el2CsxUai-HfnEFNFZ290KR3UVaA";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("Semua");

  // Filter products by category + search query
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "Semua" || product.category === activeCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayedProducts = filteredProducts.slice(0, 8);

  const sectionHeader = useScrollReveal(0.1);
  const { containerRef: productsRef, visibleItems: visibleProducts } =
    useStaggerReveal(displayedProducts.length, 0.05, 120);
  const shippingReveal = useScrollReveal(0.1);
  const footerReveal = useScrollReveal(0.1);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#f5f7f8]">
      {/* Navbar */}
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 flex justify-center py-6 w-full">
        <div className="flex flex-col w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 gap-8">
          {/* ===== Hero Section ===== */}
          <div
            className="animate-scale-in flex min-h-[320px] md:min-h-[480px] flex-col gap-4 bg-cover bg-center bg-no-repeat rounded-xl lg:rounded-2xl items-start justify-center px-6 py-10 md:px-16 md:py-20 relative overflow-hidden shadow-xl shadow-slate-200/50"
            style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="relative z-10 flex flex-col gap-3 text-left max-w-4xl">
              <span className="animate-slide-right inline-flex items-center rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white ring-1 ring-inset ring-white/30 w-fit">
                Flash Sale: Diskon 20% Bakso
              </span>
              <h1 className="animate-fade-up text-white text-2xl font-black leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl drop-shadow-sm">
                Makanan Beku Premium,
                <br />
                Langsung ke Freezer Anda
              </h1>
              <p className="animate-fade-up-delay-1 text-slate-200 text-sm md:text-lg font-medium leading-relaxed max-w-lg">
                Nikmati Nugget, Bakso, dan Dimsum berkualitas restoran di rumah.
                Pengiriman cepat se-Indonesia dengan kesegaran terjamin.
              </p>
              <div className="animate-fade-up-delay-2 flex gap-3 mt-4">
                <a
                  href="#products"
                  className="flex items-center justify-center rounded-full h-11 md:h-12 px-6 md:px-8 bg-[#3680f7] hover:bg-blue-600 text-white text-sm md:text-base font-bold transition-all hover:scale-105 shadow-lg shadow-[#3680f7]/30"
                >
                  Belanja Sekarang
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-full h-11 md:h-12 px-6 md:px-8 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 text-sm md:text-base font-bold transition-all"
                >
                  Hubungi Kami
                </a>
              </div>
            </div>
          </div>

          {/* ===== Sticky Filter Bar ===== */}
          <div
            id="products"
            className="sticky top-[73px] z-40 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 py-4 bg-[#f5f7f8]/80 backdrop-blur-lg border-y border-slate-200/50"
          >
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

          {/* ===== Section Header ===== */}
          <div
            ref={sectionHeader.ref}
            className={`flex items-center justify-between px-1 pt-2 transition-all duration-700 ease-out ${
              sectionHeader.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
              Produk Terlaris
            </h2>
            {filteredProducts.length > 8 && (
              <Link
                href="/products"
                className="text-[#3680f7] font-semibold hover:underline flex items-center gap-1 text-sm"
              >
                Lihat semua
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {/* ===== Products Grid ===== */}
          {displayedProducts.length > 0 ? (
            <div
              ref={productsRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
            >
              {displayedProducts.map((product, index) => (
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
              <PackageSearch className="mb-4 h-16 w-16" />
              <p className="text-lg font-semibold text-slate-500">
                Produk tidak ditemukan
              </p>
              <p className="mt-1 text-sm">
                Coba kata kunci lain atau pilih kategori berbeda.
              </p>
            </div>
          )}

          {/* ===== Shipping Estimator ===== */}
          <div
            id="shipping"
            ref={shippingReveal.ref}
            className={`mt-2 transition-all duration-700 ease-out ${
              shippingReveal.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <ShippingEstimator />
          </div>
        </div>
      </main>

      {/* ===== Footer ===== */}
      <footer
        id="footer"
        ref={footerReveal.ref}
        className={`border-t border-slate-200 bg-white py-10 mt-10 transition-all duration-700 ease-out ${
          footerReveal.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex flex-col max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
            {/* Brand */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-1">
                <div className="h-8 w-8 text-[#3680f7]">
                  <img src="/logo-frost-box.svg" alt="Logo" className="w-full h-full object-contain" style={{ filter: 'invert(42%) sepia(93%) saturate(1352%) hue-rotate(204deg) brightness(98%) contrast(98%)' }} />
                </div>
                <h2 className="text-lg font-bold tracking-tight text-[#3680f7]">
                  {STORE_NAME}
                </h2>
              </div>
              <p className="text-sm text-slate-500 max-w-xs">
                Partner terpercaya untuk makanan beku berkualitas tinggi di
                Indonesia. Segar, cepat, dan lezat.
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-12 flex-wrap">
              <div className="flex flex-col gap-3">
                <h4 className="font-bold text-slate-900">Perusahaan</h4>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Tentang Kami
                </a>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Karir
                </a>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Blog
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="font-bold text-slate-900">Bantuan</h4>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Pusat Bantuan
                </a>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Syarat & Ketentuan
                </a>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Kebijakan Privasi
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="font-bold text-slate-900">Sosial</h4>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Facebook
                </a>
                <a
                  href="#"
                  className="text-sm text-slate-500 hover:text-[#3680f7] transition-colors"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} {STORE_NAME}. Semua hak
              dilindungi.
            </p>
            <div className="flex gap-4 text-slate-400">
              <CreditCard className="h-5 w-5" />
              <Wallet className="h-5 w-5" />
              <Landmark className="h-5 w-5" />
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
