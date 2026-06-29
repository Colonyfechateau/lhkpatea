"use client";

import { TimelineEvent } from "@/types/timeline";
import { EventCard } from "@/components/EventCard";

const CATEGORY_LINE_COLORS: Record<string, string> = {
  milestone: "bg-amber-500",
  technology: "bg-blue-500",
  policy: "bg-purple-500",
  culture: "bg-pink-500",
  conflict: "bg-red-500",
  setback: "bg-gray-500",
  discovery: "bg-green-500",
  economic: "bg-teal-500",
};

interface VerticalTimelineProps {
  events: TimelineEvent[];
}

export function VerticalTimeline({ events }: VerticalTimelineProps) {
  return (
    <div className="relative">
      {/* Central line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-300 via-purple-300 to-pink-300 -translate-x-1/2 hidden md:block" />
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-300 via-purple-300 to-pink-300 md:hidden" />

      <div className="space-y-8 md:space-y-12">
        {events.map((event, index) => {
          const isLeft = index % 2 === 0;
          const dotColor =
            CATEGORY_LINE_COLORS[event.category] || "bg-gray-400";

          return (
            <div key={event.id} className="relative">
              {/* Dot on the line - desktop */}
              <div
                className={`hidden md:block absolute left-1/2 top-6 w-4 h-4 rounded-full border-2 border-white ${dotColor} -translate-x-1/2 z-10 shadow-md`}
              />
              {/* Dot on the line - mobile */}
              <div
                className={`md:hidden absolute left-6 top-6 w-3 h-3 rounded-full border-2 border-white ${dotColor} -translate-x-1/2 z-10 shadow-md`}
              />

              {/* Desktop: alternating layout */}
              <div className="hidden md:grid md:grid-cols-2 md:gap-8">
                {isLeft ? (
                  <>
                    <div className="text-right pr-8">
                      <div className="inline-block text-right">
                        <EventCard event={event} />
                      </div>
                    </div>
                    <div className="pl-8">
                      <div className="pt-6 text-sm font-mono text-gray-400">
                        {event.date}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-right pr-8">
                      <div className="pt-6 text-sm font-mono text-gray-400 text-right">
                        {event.date}
                      </div>
                    </div>
                    <div className="pl-8">
                      <EventCard event={event} />
                    </div>
                  </>
                )}
              </div>

              {/* Mobile: single column */}
              <div className="md:hidden pl-12">
                <EventCard event={event} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
