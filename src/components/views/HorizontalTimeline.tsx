"use client";

import { TimelineEvent } from "@/types/timeline";
import { EventCard } from "@/components/EventCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const CATEGORY_COLORS: Record<string, string> = {
  milestone: "bg-amber-500",
  technology: "bg-blue-500",
  policy: "bg-purple-500",
  culture: "bg-pink-500",
  conflict: "bg-red-500",
  setback: "bg-gray-500",
  discovery: "bg-green-500",
  economic: "bg-teal-500",
};

interface HorizontalTimelineProps {
  events: TimelineEvent[];
}

export function HorizontalTimeline({ events }: HorizontalTimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 400;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {/* Navigation arrows */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
      >
        <ChevronLeft className="w-5 h-5 text-gray-600" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
      >
        <ChevronRight className="w-5 h-5 text-gray-600" />
      </button>

      {/* Scrollable container */}
      <div
        ref={scrollRef}
        className="overflow-x-auto scrollbar-hide px-14 py-4"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="relative min-w-max">
          {/* Horizontal line */}
          <div className="absolute left-0 right-0 top-[140px] h-1 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 rounded-full" />

          <div className="flex gap-6">
            {events.map((event, index) => {
              const dotColor =
                CATEGORY_COLORS[event.category] || "bg-gray-400";
              const isAbove = index % 2 === 0;

              return (
                <div
                  key={event.id}
                  className="relative flex flex-col items-center"
                  style={{ width: "280px" }}
                >
                  {isAbove ? (
                    <>
                      <div className="mb-3 w-full">
                        <EventCard event={event} compact />
                      </div>
                      <div className="w-0.5 h-6 bg-gray-300" />
                      <div
                        className={`w-4 h-4 rounded-full ${dotColor} border-2 border-white shadow-md z-10`}
                      />
                      <div className="mt-2 text-xs font-mono text-gray-400">
                        {event.date}
                      </div>
                      <div style={{ height: "120px" }} />
                    </>
                  ) : (
                    <>
                      <div style={{ height: "120px" }} />
                      <div className="mb-2 text-xs font-mono text-gray-400">
                        {event.date}
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full ${dotColor} border-2 border-white shadow-md z-10`}
                      />
                      <div className="w-0.5 h-6 bg-gray-300" />
                      <div className="mt-3 w-full">
                        <EventCard event={event} compact />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
