"use client";

import { TimelineEvent } from "@/types/timeline";
import { useState } from "react";
import { EventCard } from "@/components/EventCard";

const CATEGORY_STYLES: Record<string, { ring: string; bg: string; text: string }> = {
  milestone: { ring: "ring-amber-400", bg: "bg-amber-100", text: "text-amber-800" },
  technology: { ring: "ring-blue-400", bg: "bg-blue-100", text: "text-blue-800" },
  policy: { ring: "ring-purple-400", bg: "bg-purple-100", text: "text-purple-800" },
  culture: { ring: "ring-pink-400", bg: "bg-pink-100", text: "text-pink-800" },
  conflict: { ring: "ring-red-400", bg: "bg-red-100", text: "text-red-800" },
  setback: { ring: "ring-gray-400", bg: "bg-gray-100", text: "text-gray-800" },
  discovery: { ring: "ring-green-400", bg: "bg-green-100", text: "text-green-800" },
  economic: { ring: "ring-teal-400", bg: "bg-teal-100", text: "text-teal-800" },
};

interface MindMapViewProps {
  events: TimelineEvent[];
  topic: string;
}

export function MindMapView({ events, topic }: MindMapViewProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  const categories = Array.from(new Set(events.map((e) => e.category)));
  const eventsByCategory: Record<string, TimelineEvent[]> = {};
  categories.forEach((cat) => {
    eventsByCategory[cat] = events.filter((e) => e.category === cat);
  });

  return (
    <div className="relative">
      {/* Central topic node */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl blur-lg opacity-30" />
          <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 text-white px-8 py-4 rounded-2xl shadow-xl">
            <h2 className="text-xl font-bold text-center">{topic}</h2>
            <p className="text-sm text-white/80 text-center mt-1">
              {events.length} events &middot; {categories.length} categories
            </p>
          </div>
        </div>
      </div>

      {/* Connector lines from center */}
      <div className="flex justify-center mb-4">
        <div className="w-0.5 h-8 bg-gradient-to-b from-purple-400 to-gray-300" />
      </div>

      {/* Category branches */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => {
          const catEvents = eventsByCategory[category];
          const styles = CATEGORY_STYLES[category] || {
            ring: "ring-gray-400",
            bg: "bg-gray-100",
            text: "text-gray-800",
          };
          const isExpanded = expandedCategory === category;

          return (
            <div key={category} className="relative">
              {/* Category node */}
              <button
                onClick={() =>
                  setExpandedCategory(isExpanded ? null : category)
                }
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  isExpanded
                    ? `ring-2 ${styles.ring} ${styles.bg} border-transparent shadow-lg`
                    : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-md"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3
                      className={`font-bold capitalize ${
                        isExpanded ? styles.text : "text-gray-800"
                      }`}
                    >
                      {category}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {catEvents.length} event
                      {catEvents.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full ${styles.bg} flex items-center justify-center`}
                  >
                    <span className={`text-sm font-bold ${styles.text}`}>
                      {catEvents.length}
                    </span>
                  </div>
                </div>

                {/* Event previews */}
                <div className="mt-3 space-y-1.5">
                  {catEvents
                    .slice(0, isExpanded ? catEvents.length : 3)
                    .map((event) => (
                      <div
                        key={event.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEvent(
                            selectedEvent?.id === event.id ? null : event
                          );
                        }}
                        className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                          selectedEvent?.id === event.id
                            ? `${styles.bg} ring-1 ${styles.ring}`
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            event.importance === 1
                              ? "bg-amber-500"
                              : event.importance === 2
                              ? "bg-blue-400"
                              : "bg-gray-300"
                          }`}
                        />
                        <span className="text-sm text-gray-700 truncate">
                          {event.title}
                        </span>
                        <span className="text-xs text-gray-400 flex-shrink-0 ml-auto">
                          {event.date}
                        </span>
                      </div>
                    ))}
                  {!isExpanded && catEvents.length > 3 && (
                    <p className="text-xs text-gray-400 pl-4">
                      +{catEvents.length - 3} more...
                    </p>
                  )}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected event detail */}
      {selectedEvent && (
        <div className="mt-6">
          <div className="relative max-w-2xl mx-auto">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-800 text-white text-xs flex items-center justify-center z-10 hover:bg-gray-700"
            >
              x
            </button>
            <EventCard event={selectedEvent} />
          </div>
        </div>
      )}
    </div>
  );
}
