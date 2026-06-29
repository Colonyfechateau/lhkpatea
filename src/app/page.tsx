"use client";

import { useState, useCallback } from "react";
import { TimelineAnalysis, TimelineEvent, ViewMode } from "@/types/timeline";
import { DEMO_DATA } from "@/lib/demo-data";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import { CategoryFilter } from "@/components/CategoryFilter";
import { LoadingAnimation } from "@/components/LoadingAnimation";
import { VerticalTimeline } from "@/components/views/VerticalTimeline";
import { HorizontalTimeline } from "@/components/views/HorizontalTimeline";
import { MapView } from "@/components/views/MapView";
import { WaterfallView } from "@/components/views/WaterfallView";
import { CardGridView } from "@/components/views/CardGridView";
import { MindMapView } from "@/components/views/MindMapView";
import { Search, Brain, Lightbulb, Sparkles } from "lucide-react";

export default function HomePage() {
  const [topic, setTopic] = useState("");
  const [analysis, setAnalysis] = useState<TimelineAnalysis | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("vertical");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!topic.trim()) return;

      setIsLoading(true);
      setError(null);
      setAnalysis(null);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic: topic.trim() }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Analysis failed");
        }

        const data: TimelineAnalysis = await res.json();
        setAnalysis(data);
        const categories = Array.from(
          new Set(data.events.map((e: TimelineEvent) => e.category))
        );
        setSelectedCategories(categories);
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Something went wrong";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    },
    [topic]
  );

  const handleDemo = useCallback(() => {
    setAnalysis(DEMO_DATA);
    setTopic(DEMO_DATA.topic);
    const categories = Array.from(
      new Set(DEMO_DATA.events.map((e) => e.category))
    );
    setSelectedCategories(categories);
    setError(null);
  }, []);

  const filteredEvents = analysis
    ? analysis.events.filter((e) => selectedCategories.includes(e.category))
    : [];

  const renderView = () => {
    if (!analysis) return null;

    switch (viewMode) {
      case "vertical":
        return <VerticalTimeline events={filteredEvents} />;
      case "horizontal":
        return <HorizontalTimeline events={filteredEvents} />;
      case "map":
        return <MapView events={filteredEvents} />;
      case "waterfall":
        return <WaterfallView events={filteredEvents} />;
      case "cards":
        return <CardGridView events={filteredEvents} />;
      case "mindmap":
        return <MindMapView events={filteredEvents} topic={analysis.topic} />;
      default:
        return <VerticalTimeline events={filteredEvents} />;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                AI Timeline Analyzer
              </h1>
              <p className="text-xs text-gray-500">
                Deep analysis with multi-view timeline visualization
              </p>
            </div>
          </div>

          {/* Search form */}
          <form onSubmit={handleAnalyze} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter a topic for AI deep analysis... (e.g., History of AI, Space Exploration, Renaissance)"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !topic.trim()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium text-sm hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 shadow-md hover:shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              Analyze
            </button>
            <button
              type="button"
              onClick={handleDemo}
              className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-600 font-medium text-sm hover:bg-gray-50 transition-all"
            >
              Demo
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Error */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            <p className="font-medium">Analysis Error</p>
            <p className="mt-1">{error}</p>
            <p className="mt-2 text-xs text-red-500">
              Tip: Make sure OPENAI_API_KEY is set in .env.local, or click
              &quot;Demo&quot; to see sample data.
            </p>
          </div>
        )}

        {/* Loading */}
        {isLoading && <LoadingAnimation />}

        {/* Results */}
        {analysis && !isLoading && (
          <>
            {/* Summary */}
            <div className="mb-6 p-5 rounded-xl bg-white border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-2">
                {analysis.topic}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {analysis.summary}
              </p>
            </div>

            {/* Insights */}
            {analysis.insights.length > 0 && (
              <div className="mb-6 p-5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-amber-600" />
                  <h3 className="text-sm font-bold text-amber-800">
                    Key Insights
                  </h3>
                </div>
                <ul className="space-y-2">
                  {analysis.insights.map((insight, i) => (
                    <li
                      key={i}
                      className="text-sm text-amber-900/80 flex gap-2"
                    >
                      <span className="text-amber-400 flex-shrink-0">
                        &bull;
                      </span>
                      {insight}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* View controls */}
            <div className="mb-4 space-y-3">
              <ViewSwitcher mode={viewMode} onChange={setViewMode} />
              <CategoryFilter
                events={analysis.events}
                selected={selectedCategories}
                onChange={setSelectedCategories}
              />
            </div>

            {/* Stats bar */}
            <div className="mb-6 flex items-center gap-4 text-xs text-gray-500">
              <span>
                Showing {filteredEvents.length} of {analysis.events.length}{" "}
                events
              </span>
              <span>&middot;</span>
              <span>
                {
                  filteredEvents.filter((e) => e.importance === 1).length
                }{" "}
                key events
              </span>
              <span>&middot;</span>
              <span>
                {filteredEvents.filter((e) => e.location).length} with
                locations
              </span>
            </div>

            {/* Visualization */}
            {filteredEvents.length > 0 ? (
              renderView()
            ) : (
              <div className="text-center py-16 text-gray-400">
                <p className="text-lg">No events match the selected filters</p>
                <p className="text-sm mt-1">
                  Try selecting more categories above
                </p>
              </div>
            )}
          </>
        )}

        {/* Empty state */}
        {!analysis && !isLoading && !error && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
              <Brain className="w-10 h-10 text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              AI Timeline Analyzer
            </h2>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              Enter any topic and let AI deep thinking analyze its history,
              development, and key milestones. View results in 6 different
              visualization formats.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {[
                "History of AI",
                "Space Exploration",
                "Internet Evolution",
                "Renaissance Art",
                "Climate Change",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setTopic(suggestion)}
                  className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-sm text-gray-600 hover:border-blue-300 hover:text-blue-600 transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>
            <button
              onClick={handleDemo}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium hover:from-blue-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
            >
              Try Demo Data
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
