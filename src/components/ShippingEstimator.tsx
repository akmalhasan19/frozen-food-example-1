"use client";

import { useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";
import { SHIPPING_AREAS, formatPrice } from "@/lib/constants";

export default function ShippingEstimator() {
  const [selectedArea, setSelectedArea] = useState("");
  const [showResult, setShowResult] = useState(false);

  const selectedShipping = SHIPPING_AREAS.find((s) => s.area === selectedArea);

  const handleCheck = () => {
    if (selectedArea) setShowResult(true);
  };

  return (
    <div id="shipping">
      <div className="rounded-xl bg-white p-6 lg:p-10 shadow-sm border border-slate-100 flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8">
        <div className="flex-1 space-y-2">
          <h3 className="text-xl lg:text-2xl font-bold text-slate-900">
            Estimasi Ongkos Kirim
          </h3>
          <p className="text-sm text-slate-500 max-w-md">
            Pilih area pengiriman untuk melihat estimasi biaya pengiriman
            makanan beku Anda.
          </p>
        </div>
        <div className="flex-1 w-full flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <MapPin className="h-4 w-4 text-slate-400" />
            </div>
            <select
              value={selectedArea}
              onChange={(e) => {
                setSelectedArea(e.target.value);
                setShowResult(false);
              }}
              className="block w-full rounded-full border border-slate-200 bg-slate-50 pl-11 pr-10 py-3 text-sm text-slate-700 outline-none focus:border-[#3680f7] focus:ring-1 focus:ring-[#3680f7] appearance-none"
            >
              <option value="">— Pilih area —</option>
              {SHIPPING_AREAS.map((s) => (
                <option key={s.area} value={s.area}>
                  {s.area}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </div>
          </div>
          <button
            onClick={handleCheck}
            className="bg-[#3680f7] hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full transition-colors whitespace-nowrap"
          >
            Cek Ongkir
          </button>
        </div>
      </div>

      {/* Result */}
      {showResult && selectedShipping && (
        <div className="mt-4 rounded-xl bg-[#3680f7] px-6 py-4 text-white flex items-center gap-3 shadow-lg shadow-[#3680f7]/20">
          <MapPin className="h-5 w-5 shrink-0" />
          <span className="text-sm font-medium">
            Ongkir ke <strong>{selectedShipping.area}</strong>:{" "}
            <strong>{formatPrice(selectedShipping.cost)}</strong>
          </span>
        </div>
      )}
    </div>
  );
}
