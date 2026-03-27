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
        className={`label-sm rounded-sm px-3 py-1.5 shadow-xs transition-colors duration-150 ${
          selected === null
            ? "bg-primary text-primary-foreground"
            : "bg-card text-card-foreground border border-border hover:bg-hover"
        }`}
      >
        All (100)
      </button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(selected === cat.slug ? null : cat.slug)}
          className={`label-sm rounded-sm px-3 py-1.5 shadow-xs transition-colors duration-150 ${
            selected === cat.slug
              ? "bg-primary text-primary-foreground"
              : "bg-card text-card-foreground border border-border hover:bg-hover"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
