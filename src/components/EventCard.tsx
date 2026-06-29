"use client";

import { TimelineEvent } from "@/types/timeline";
import { MapPin, Calendar, Tag } from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
  milestone: "bg-amber-100 text-amber-800 border-amber-300",
  technology: "bg-blue-100 text-blue-800 border-blue-300",
  policy: "bg-purple-100 text-purple-800 border-purple-300",
  culture: "bg-pink-100 text-pink-800 border-pink-300",
  conflict: "bg-red-100 text-red-800 border-red-300",
  setback: "bg-gray-100 text-gray-800 border-gray-300",
  discovery: "bg-green-100 text-green-800 border-green-300",
  economic: "bg-teal-100 text-teal-800 border-teal-300",
};

const IMPORTANCE_STYLES: Record<number, string> = {
  1: "ring-2 ring-amber-400 shadow-lg",
  2: "ring-1 ring-gray-200 shadow-md",
  3: "shadow-sm",
};

interface EventCardProps {
  event: TimelineEvent;
  compact?: boolean;
}

export function EventCard({ event, compact = false }: EventCardProps) {
  const catColor =
    CATEGORY_COLORS[event.category] ||
    "bg-gray-100 text-gray-800 border-gray-300";
  const impStyle = IMPORTANCE_STYLES[event.importance] || "";

  if (compact) {
    return (
      <div
        className={`rounded-lg bg-white p-3 ${impStyle} border border-gray-100 transition-all hover:scale-[1.02]`}
      >
        <div className="flex items-center gap-2 mb-1">
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded-full border ${catColor}`}
          >
            {event.category}
          </span>
          <span className="text-xs text-gray-500">{event.date}</span>
        </div>
        <h4 className="text-sm font-semibold text-gray-900 leading-tight">
          {event.title}
        </h4>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl bg-white p-5 ${impStyle} border border-gray-100 transition-all hover:shadow-xl hover:scale-[1.01]`}
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`text-xs px-2 py-1 rounded-full border font-medium ${catColor}`}
        >
          {event.category}
        </span>
        {event.importance === 1 && (
          <span className="text-xs px-2 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-medium">
            Key Event
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2">{event.title}</h3>

      <p className="text-sm text-gray-600 leading-relaxed mb-3">
        {event.description}
      </p>

      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" />
          {event.date}
        </span>
        {event.location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {event.location.name}
          </span>
        )}
        {event.tags && event.tags.length > 0 && (
          <span className="flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" />
            {event.tags.join(", ")}
          </span>
        )}
      </div>
    </div>
  );
}
