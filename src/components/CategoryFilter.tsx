"use client";

import { categories } from "@/data/providers";

interface CategoryFilterProps {
  selected: string | null;
  onChange: (slug: string | null) => void;
}

export default function CategoryFilter({
  selected,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={`label-sm rounded-full px-4 py-1.5 transition-colors duration-150 border ${
          selected === null
            ? "bg-[#cdbdff] border-[#cdbdff] text-black"
            : "bg-transparent text-foreground border-border hover:bg-hover"
        }`}
      >
        All (100)
      </button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(selected === cat.slug ? null : cat.slug)}
          className={`label-sm rounded-full px-4 py-1.5 transition-colors duration-150 border ${
            selected === cat.slug
              ? "bg-[#cdbdff] border-[#cdbdff] text-black"
              : "bg-transparent text-foreground border-border hover:bg-hover"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
