// ============================================================
// FrostBox — Frozen Food Catalog Data
// All product & category data is hardcoded here (no database).
// ============================================================

export const STORE_NAME = "FrostBox";
export const WHATSAPP_NUMBER = "6281234567890";

// --------------- Categories ---------------

export const CATEGORIES = [
  "Semua",
  "Nugget",
  "Bakso",
  "Dimsum",
  "Sosis",
  "Kentang",
] as const;

export type Category = (typeof CATEGORIES)[number];

// --------------- Products ---------------

export interface Product {
  id: string;
  name: string;
  price: number;
  weight: string;
  category: Exclude<Category, "Semua">;
  imagePath: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "nugget-ayam-original",
    name: "Nugget Ayam Original",
    price: 45000,
    weight: "500g",
    category: "Nugget",
    imagePath: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdc-eRFY8Q2w-sDvm56iDkdZy8aexCNtCybweKZlIDPS62fmqgNT4vruKmrZL381bfDj6qCd0XSJuVeuplKWpSvWk0eTDEymQ-xMHivoiTsgQEAIpwVhyNpfe7xGv_gsw62zffautbdBg_K4OECrfG6keGKm_UUvONUXnmexcVKgnDkJimV_xsCm4al-ccfzqfsbZvtArVHOWaZfBtLfwb_jhfOTQKT7hWw4sVZY91SX4WJWHcBO5-MHBHKsyc-Gy2D-_EMO4-Vvc",
    description:
      "Nugget ayam renyah dengan daging pilihan, cocok untuk camilan keluarga.",
  },
  {
    id: "tuna-segar",
    name: "Tuna Segar",
    price: 52000,
    weight: "400g",
    category: "Nugget", // Note: You might want to change this category later
    imagePath: "/tuna-segar.jpg",
    description:
      "Potongan ikan tuna segar berkualitas tinggi, siap untuk dimasak.",
  },
  {
    id: "bakso-sapi-premium",
    name: "Bakso Sapi Premium",
    price: 38000,
    weight: "300g",
    category: "Bakso",
    imagePath: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjspJgqLeay7bultXk8xUEh31xKNr6b1JUvVXf3VIqHQXQbnlzsycxivFuuzK61nVDQvC2mkdJEMOdGfkTOOftqFgn4ZTVBN0b28hm0qZDAF0YJhBL_ge85OdpFkcNu-EYOwmmPB0WO2f9xNmei9TMG0qJXGXoAEZqvA7kJscXd3s-2eGrNFTa3xC2owSsLYr2Z5G4CFp5LCVH5xcy1xiukW0gLtHtTwLZEKmrrrDXguI6Ro_iBIaMFHx6NaGjP36sjFnCYb42E8A",
    description:
      "Bakso sapi kenyal dengan daging sapi pilihan tanpa bahan pengawet.",
  },
  {
    id: "bakso-ikan-tenggiri",
    name: "Bakso Ikan Tenggiri",
    price: 35000,
    weight: "300g",
    category: "Bakso",
    imagePath: "/bakso-ikan-tenggiri.jpg",
    description:
      "Bakso ikan tenggiri segar, lembut dan kaya rasa laut.",
  },
  {
    id: "dimsum-ayam-udang",
    name: "Dimsum Ayam Udang",
    price: 42000,
    weight: "250g",
    category: "Dimsum",
    imagePath: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMsAXsdr4gvB_SA0EejYK0TQeNLyBMv2-HCSk7ZhjlgnJZJyndRA-XlWihPKUq2_Zr3SsWVPVwYWRAAUp2aiqWDKMr3Th-h8sVh0jO0d-RC-CIED2QBO8k88tQEOyW6XupipfsfDQ4Q2rem4PIruwouKB8jPdkjHGxsrO_KTr2Jj6tVBptnTAlk6_-kgyfNYNX9ajQhxVEwo8hZ70UGqmGSAyOSUQrYt9e1AlafiYN8Dp_wzP529L_nIdKki1PU0wCAQas0HXVPcY",
    description:
      "Dimsum kukus isi ayam dan udang, cita rasa Oriental autentik.",
  },
  {
    id: "siomay-ikan",
    name: "Siomay Ikan",
    price: 28000,
    weight: "200g",
    category: "Dimsum",
    imagePath: "/siomay-ikan.jpg",
    description:
      "Siomay ikan lembut siap kukus, praktis untuk santapan sehari-hari.",
  },
  {
    id: "sosis-sapi-jumbo",
    name: "Sosis Sapi Jumbo",
    price: 55000,
    weight: "500g",
    category: "Sosis",
    imagePath: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZFkOCK00_7d_ddTDA1baX_qWS9_PGHqmXoVFid7U0WxnOHJPJ0f7Fa2fyQjgnlfzSf3S0pfFH3xuDHP5sH2NJtA_JfWC3k_YIth1jhdmgi_OkA8rZ_ICgizXV7e1OJx5TYPdVlmz28Xl0tMwFp0yGhgSPmIk_ULyOOD9j9BA0sCSOfQTAEf5lhwHPDuiILIgitGy21EQY-cekypWhPSe2X11ZIaRA8qQQhN64Us3IWAV62jZ_odxZtvReBeBYEok0TLsnbkwwkWs",
    description:
      "Sosis sapi jumbo, gurih dan juicy — sempurna untuk BBQ.",
  },
  {
    id: "sosis-ayam-keju",
    name: "Sosis Ayam Keju",
    price: 48000,
    weight: "400g",
    category: "Sosis",
    imagePath: "/sosis-ayam-keju.jpg",
    description:
      "Sosis ayam dengan isian keju yang creamy, favorit segala usia.",
  },
  {
    id: "kentang-goreng-crinkle",
    name: "Kentang Goreng Crinkle",
    price: 32000,
    weight: "1kg",
    category: "Kentang",
    imagePath: "https://placehold.co/600x450/D97706/FFFFFF?text=Kentang+Crinkle",
    description:
      "Kentang goreng crinkle cut renyah, tinggal goreng 3 menit.",
  },
  {
    id: "kentang-goreng-shoestring",
    name: "Kentang Goreng Shoestring",
    price: 30000,
    weight: "1kg",
    category: "Kentang",
    imagePath: "https://placehold.co/600x450/B45309/FFFFFF?text=Kentang+Shoe",
    description:
      "Kentang shoestring tipis dan renyah, cocok untuk snack atau pendamping.",
  },
];

// --------------- Shipping Areas ---------------

export interface ShippingArea {
  area: string;
  cost: number;
}

export const SHIPPING_AREAS: ShippingArea[] = [
  { area: "Jakarta", cost: 10000 },
  { area: "Bogor", cost: 15000 },
  { area: "Depok", cost: 15000 },
  { area: "Tangerang", cost: 12000 },
  { area: "Bekasi", cost: 12000 },
  { area: "Bandung", cost: 20000 },
];

// --------------- Utilities ---------------

/**
 * Formats a number price into Indonesian Rupiah string.
 * e.g. 45000 → "Rp 45.000"
 */
export function formatPrice(price: number): string {
  return `Rp ${price.toLocaleString("id-ID")}`;
}

/**
 * Generates a WhatsApp order link for a specific product.
 */
export function generateWhatsAppLink(product: Product): string {
  const message = encodeURIComponent(
    `Halo, saya mau pesan *${product.name}* (${product.weight}) seharga ${formatPrice(product.price)}. Terima kasih!`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

/**
 * Generates a general WhatsApp chat link.
 */
export function generateWhatsAppGeneralLink(): string {
  const message = encodeURIComponent(
    `Halo, saya ingin bertanya tentang produk ${STORE_NAME}.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
