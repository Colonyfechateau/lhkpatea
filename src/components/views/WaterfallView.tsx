"use client";

import { TimelineEvent } from "@/types/timeline";
import { EventCard } from "@/components/EventCard";

const SWIMLANE_COLORS: Record<string, { bg: string; border: string; header: string }> = {
  milestone: { bg: "bg-amber-50", border: "border-amber-200", header: "bg-amber-500" },
  technology: { bg: "bg-blue-50", border: "border-blue-200", header: "bg-blue-500" },
  policy: { bg: "bg-purple-50", border: "border-purple-200", header: "bg-purple-500" },
  culture: { bg: "bg-pink-50", border: "border-pink-200", header: "bg-pink-500" },
  conflict: { bg: "bg-red-50", border: "border-red-200", header: "bg-red-500" },
  setback: { bg: "bg-gray-50", border: "border-gray-200", header: "bg-gray-500" },
  discovery: { bg: "bg-green-50", border: "border-green-200", header: "bg-green-500" },
  economic: { bg: "bg-teal-50", border: "border-teal-200", header: "bg-teal-500" },
};

interface WaterfallViewProps {
  events: TimelineEvent[];
}

export function WaterfallView({ events }: WaterfallViewProps) {
  const categories = Array.from(new Set(events.map((e) => e.category)));

  const eventsByCategory: Record<string, TimelineEvent[]> = {};
  categories.forEach((cat) => {
    eventsByCategory[cat] = events.filter((e) => e.category === cat);
  });

  return (
    <div className="space-y-6">
      {categories.map((category) => {
        const catEvents = eventsByCategory[category];
        const colors = SWIMLANE_COLORS[category] || {
          bg: "bg-gray-50",
          border: "border-gray-200",
          header: "bg-gray-500",
        };

        return (
          <div
            key={category}
            className={`rounded-xl border ${colors.border} overflow-hidden`}
          >
            {/* Swimlane header */}
            <div
              className={`${colors.header} px-5 py-3 flex items-center justify-between`}
            >
              <h3 className="text-white font-semibold capitalize">
                {category}
              </h3>
              <span className="text-white/80 text-sm">
                {catEvents.length} event{catEvents.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Swimlane content - horizontal scroll */}
            <div className={`${colors.bg} p-4`}>
              <div className="relative">
                {/* Connection line */}
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2" />

                <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "thin" }}>
                  {catEvents.map((event, idx) => (
                    <div
                      key={event.id}
                      className="relative flex-shrink-0"
                      style={{ width: "300px" }}
                    >
                      {/* Step number */}
                      <div className="absolute -top-1 -left-1 w-6 h-6 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center text-xs font-bold text-gray-600 z-10">
                        {idx + 1}
                      </div>
                      <EventCard event={event} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
