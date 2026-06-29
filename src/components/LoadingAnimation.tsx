"use client";

import { Brain } from "lucide-react";

export function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-blue-400/20 animate-ping" />
        <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center animate-pulse">
          <Brain className="w-8 h-8 text-white" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-800">AI Deep Thinking...</p>
        <p className="text-sm text-gray-500 mt-1">
          Analyzing topic and generating timeline
        </p>
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
