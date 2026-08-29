# Waypoint

### Plan less. Experience more.

Waypoint is an AI-powered trip planner that turns natural-language travel requests into structured, validated, and interactive itineraries.

## Features

* Natural-language trip planning with Gemini
* Intent handling for valid, vague, and irrelevant requests
* Structured AI responses validated with Zod
* Interactive day-by-day timeline
* Add, edit, delete, reorder, and complete stops
* AI-powered itinerary refinement
* Full itinerary regeneration
* localStorage persistence
* Loading, empty, and error states
* Protection against malformed and stale AI responses
* Responsive desktop and mobile UI

## Tech Stack

* **Frontend:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React
* **Backend:** Express.js
* **AI:** Gemini API
* **Validation:** Zod
* **Drag & Drop:** dnd-kit
* **Persistence:** localStorage

## Getting Started

### Install

```bash
npm install
```

### Environment Variables

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

See `.env.example` for reference.

### Run

Start the backend:

```bash
node server.js
```

In another terminal, start the frontend:

```bash
npm run dev
```

Then open `http://localhost:5173`.

## Architecture

```text
User Input
    ↓
React + Express API
    ↓
Gemini
    ↓
JSON Parse & Validation
    ↓
Zod
    ↓
Normalize Response
    ↓
React State
    ↓
Interactive Itinerary
    ↓
localStorage
```

The Gemini API key is kept server-side and is never exposed to the client.

## AI & Failure Handling

Gemini responses are treated as untrusted input. Responses are parsed, validated with Zod, and normalized before entering application state.

Waypoint handles malformed JSON, invalid schemas, empty responses, irrelevant prompts, API failures, slow requests, and stale responses.

During regeneration or refinement, the existing valid itinerary is preserved until the new response is successfully validated.

## AI Usage

AI tools, including Gemini through Antigravity IDE, were used for development assistance, boilerplate generation, debugging, and prompt refinement. Generated code was reviewed, adapted, and tested during implementation.

## Known Limitations

* AI-generated travel information may not always be accurate or up to date.
* Saved itineraries are local to the current browser/device.
* Reordering is currently limited to stops within the same day.
* Live maps, booking, and flight integrations are not included.

## Time Spent

Approximately **6 hours**.
