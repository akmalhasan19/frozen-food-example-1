"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import {
  type Product,
  formatPrice,
  generateWhatsAppLink,
} from "@/lib/constants";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const waLink = generateWhatsAppLink(product);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-4xl bg-white shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Image — 4:3 aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
        <Image
          src={product.imagePath}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        {/* Weight badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-2.5 py-1 rounded text-slate-700 shadow-sm">
          {product.weight}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold text-slate-900 lg:text-lg">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-slate-500 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-bold text-[#3680f7]">
            {formatPrice(product.price)}
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            title="Pesan via WhatsApp"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-green-500 hover:bg-green-500 hover:text-white transition-colors"
          >
            <MessageCircle className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </div>
  );
}
