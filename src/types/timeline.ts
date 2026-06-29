export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  category: string;
  importance: 1 | 2 | 3;
  location?: {
    name: string;
    lat: number;
    lng: number;
  };
  tags?: string[];
}

export interface TimelineAnalysis {
  topic: string;
  summary: string;
  events: TimelineEvent[];
  insights: string[];
}

export type ViewMode =
  | "vertical"
  | "horizontal"
  | "map"
  | "waterfall"
  | "cards"
  | "mindmap";
