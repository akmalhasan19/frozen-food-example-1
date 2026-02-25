"use client";

import { CATEGORIES, type Category } from "@/lib/constants";

interface CategoryFilterProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide items-center">
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`flex h-10 shrink-0 items-center justify-center rounded-full px-6 text-sm transition-all duration-200 active:scale-95 ${
              isActive
                ? "bg-slate-900 text-white font-bold shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 font-medium hover:border-[#3680f7] hover:text-[#3680f7]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
