"use client";

import { TimelineEvent } from "@/types/timeline";
import { EventCard } from "@/components/EventCard";

interface CardGridViewProps {
  events: TimelineEvent[];
}

export function CardGridView({ events }: CardGridViewProps) {
  const sortedEvents = [...events].sort((a, b) => a.importance - b.importance);

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {sortedEvents.map((event) => (
        <div key={event.id} className="break-inside-avoid">
          <EventCard event={event} />
        </div>
      ))}
    </div>
  );
}
