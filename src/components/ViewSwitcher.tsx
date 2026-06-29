"use client";

import { ViewMode } from "@/types/timeline";
import {
  AlignVerticalSpaceAround,
  AlignHorizontalSpaceAround,
  Map,
  Layers,
  LayoutGrid,
  GitBranch,
} from "lucide-react";

interface ViewConfig {
  mode: ViewMode;
  label: string;
  icon: React.ElementType;
}

const VIEWS: ViewConfig[] = [
  { mode: "vertical", label: "Vertical Timeline", icon: AlignVerticalSpaceAround },
  { mode: "horizontal", label: "Horizontal", icon: AlignHorizontalSpaceAround },
  { mode: "map", label: "Map View", icon: Map },
  { mode: "waterfall", label: "Waterfall", icon: Layers },
  { mode: "cards", label: "Card Grid", icon: LayoutGrid },
  { mode: "mindmap", label: "Mind Map", icon: GitBranch },
];

interface ViewSwitcherProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ViewSwitcher({ mode, onChange }: ViewSwitcherProps) {
  return (
    <div className="flex flex-wrap gap-1 p-1 bg-gray-100 rounded-xl">
      {VIEWS.map((view) => {
        const Icon = view.icon;
        const isActive = mode === view.mode;
        return (
          <button
            key={view.mode}
            onClick={() => onChange(view.mode)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{view.label}</span>
          </button>
        );
      })}
    </div>
  );
}
