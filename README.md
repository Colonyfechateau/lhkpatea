# AI Timeline Analyzer

A web application that takes a topic as input, uses AI deep thinking to analyze it, and displays the summarized content in multiple timeline visualization formats.

## Features

- **AI Deep Analysis**: Uses OpenAI GPT-4o to analyze any topic and generate structured timeline data
- **6 Visualization Modes**:
  - Vertical Timeline - Classic alternating card timeline
  - Horizontal Timeline - Scrollable horizontal bar
  - Map View - Geographic visualization with Leaflet markers
  - Waterfall View - Category-based swimlane layout
  - Card Grid - Responsive masonry grid
  - Mind Map - Radial category tree
- **Category Filtering**: Filter events by category
- **Demo Mode**: Built-in demo data for testing without an API key

## Tech Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- OpenAI API (GPT-4o)
- Leaflet / react-leaflet (Map visualization)
- Lucide React (Icons)

## Getting Started

```bash
npm install
```

Create `.env.local` with your OpenAI API key:

```
OPENAI_API_KEY=your-key-here
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

You can also click "Demo" to see the app with built-in sample data (no API key required).

## Build

```bash
npm run build
npm start
```
