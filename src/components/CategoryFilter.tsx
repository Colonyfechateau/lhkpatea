"use client";

import { TimelineEvent } from "@/types/timeline";

const CATEGORY_DOT_COLORS: Record<string, string> = {
  milestone: "bg-amber-500",
  technology: "bg-blue-500",
  policy: "bg-purple-500",
  culture: "bg-pink-500",
  conflict: "bg-red-500",
  setback: "bg-gray-500",
  discovery: "bg-green-500",
  economic: "bg-teal-500",
};

interface CategoryFilterProps {
  events: TimelineEvent[];
  selected: string[];
  onChange: (categories: string[]) => void;
}

export function CategoryFilter({
  events,
  selected,
  onChange,
}: CategoryFilterProps) {
  const categories = Array.from(new Set(events.map((e) => e.category)));

  const toggle = (cat: string) => {
    if (selected.includes(cat)) {
      onChange(selected.filter((c) => c !== cat));
    } else {
      onChange([...selected, cat]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() =>
          onChange(
            selected.length === categories.length ? [] : [...categories]
          )
        }
        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
          selected.length === categories.length
            ? "bg-gray-900 text-white border-gray-900"
            : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
        }`}
      >
        All
      </button>
      {categories.map((cat) => {
        const isActive = selected.includes(cat);
        const dot = CATEGORY_DOT_COLORS[cat] || "bg-gray-400";
        const count = events.filter((e) => e.category === cat).length;
        return (
          <button
            key={cat}
            onClick={() => toggle(cat)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              isActive
                ? "bg-gray-800 text-white border-gray-800"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${dot}`} />
            {cat}
            <span className="opacity-60">({count})</span>
          </button>
        );
      })}
    </div>
  );
}
