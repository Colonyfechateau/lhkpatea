"use client";

import { TimelineEvent } from "@/types/timeline";
import { useEffect, useRef, useState } from "react";
import { EventCard } from "@/components/EventCard";

interface MapViewProps {
  events: TimelineEvent[];
}

export function MapView({ events }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(
    null
  );
  const [mapReady, setMapReady] = useState(false);

  const eventsWithLocation = events.filter((e) => e.location);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    let cancelled = false;

    async function initMap() {
      const L = await import("leaflet");
      // @ts-expect-error CSS import for leaflet styles
      await import("leaflet/dist/leaflet.css");

      if (cancelled || !mapRef.current) return;

      const map = L.map(mapRef.current, {
        center: [30, 0],
        zoom: 2,
        scrollWheelZoom: true,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 18,
      }).addTo(map);

      const MARKER_COLORS: Record<string, string> = {
        milestone: "#f59e0b",
        technology: "#3b82f6",
        policy: "#a855f7",
        culture: "#ec4899",
        conflict: "#ef4444",
        setback: "#6b7280",
        discovery: "#22c55e",
        economic: "#14b8a6",
      };

      const bounds: L.LatLngExpression[] = [];

      eventsWithLocation.forEach((event) => {
        if (!event.location) return;
        const color = MARKER_COLORS[event.category] || "#6b7280";
        const size = event.importance === 1 ? 14 : event.importance === 2 ? 10 : 8;

        const icon = L.divIcon({
          className: "custom-marker",
          html: `<div style="
            width: ${size * 2}px;
            height: ${size * 2}px;
            background: ${color};
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            cursor: pointer;
          "></div>`,
          iconSize: [size * 2, size * 2],
          iconAnchor: [size, size],
        });

        const marker = L.marker([event.location.lat, event.location.lng], {
          icon,
        }).addTo(map);

        marker.bindTooltip(
          `<b>${event.title}</b><br/>${event.date}<br/>${event.location.name}`,
          { direction: "top", offset: [0, -size] }
        );

        marker.on("click", () => {
          setSelectedEvent(event);
        });

        bounds.push([event.location.lat, event.location.lng]);
      });

      if (bounds.length > 0) {
        map.fitBounds(L.latLngBounds(bounds), { padding: [50, 50] });
      }

      mapInstanceRef.current = map;
      setMapReady(true);
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative rounded-xl overflow-hidden border border-gray-200">
      <div ref={mapRef} className="w-full h-[500px] md:h-[600px]" />

      {!mapReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
          <p className="text-gray-500">Loading map...</p>
        </div>
      )}

      {selectedEvent && (
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-[1000]">
          <div className="relative">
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

      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-md z-[1000]">
        <p className="text-xs font-semibold text-gray-700 mb-2">Events</p>
        <p className="text-xs text-gray-500">
          {eventsWithLocation.length} locations
        </p>
        <p className="text-xs text-gray-400 mt-1">Click markers for details</p>
      </div>
    </div>
  );
}
