# CoC Base Layout Generator

An AI-powered Clash of Clans base layout generator with a visual grid editor. Design war and trophy bases using a 44x44 interactive canvas, or let Claude generate layouts from natural language descriptions.

![Screenshot placeholder](docs/screenshot.png)

## Features

- Interactive 44x44 grid canvas (PixiJS v8) with pan, zoom, and drag-and-drop
- Complete TH1-18 building catalog with accurate counts and sizes
- AI-powered layout generation via Claude (Anthropic API)
- Building palette with category-based organization
- Undo/redo history
- Save/load layouts to localStorage
- JSON export/import
- Dark theme
- Keyboard shortcuts (Ctrl+Z, Ctrl+Shift+Z, Ctrl+S, Escape, Delete)

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Canvas**: PixiJS v8 + pixi-viewport
- **State**: Zustand
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **API Proxy**: Express
- **AI**: Anthropic Claude API

## Setup

```bash
npm install
cp .env.example .env
# Edit .env and add your Anthropic API key (optional — can also set via UI)
npm run dev
```

This starts both the Vite dev server (port 5173) and the Express API proxy (port 3001).

## Architecture

```
src/
  store/     — Zustand store (layout state, undo/redo, API key)
  model/     — Building catalog, layout types, validation
  canvas/    — PixiJS rendering (grid, sprites, interactions)
  ui/        — React components (sidebar, toolbar, prompt, settings)
  ai/        — LLM integration (system prompt, API caller)
  export/    — JSON export, deeplink encoder
  utils/     — Constants, colors
server/
  proxy.ts   — Express API proxy for Anthropic
```

PixiJS and React are separate rendering systems that communicate exclusively through the Zustand store. All building data lives in `src/model/buildings.ts` as the single source of truth.

## Using the AI Generator

1. Configure your Anthropic API key in Settings (gear icon) or `.env` file
2. Select a Town Hall level from the sidebar dropdown
3. Type a description in the prompt panel (e.g., "Anti-3 star war base with central TH")
4. Click "Generate" — the AI will produce a complete base layout
5. Drag buildings to adjust, right-click to remove

## Export

- **JSON**: Download or copy the layout as a JSON file for sharing or backup
- **Deeplink**: Copy a Supercell-compatible link (stub — binary encoding TBD)
- **Import**: Load a previously exported JSON layout
