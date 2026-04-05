# CoC Base Layout Generator

## Quick start
npm install
npm run dev

## Architecture
- React + TypeScript + Vite
- PixiJS v8 for the 44x44 grid canvas
- Zustand for state management (bridge between React UI and Pixi canvas)
- Tailwind CSS for UI panels
- Express proxy server for Anthropic API calls

## Key conventions
- PixiJS and React are SEPARATE rendering systems. They communicate ONLY through the Zustand store.
- All building data lives in src/model/buildings.ts — single source of truth.
- Grid coordinates: (0,0) = top-left, building position = top-left corner.
- API key is NEVER exposed in frontend code. All LLM calls go through server/proxy.ts.

## File structure
src/store/     — Zustand store (layout state, selected building, history, API key)
src/model/     — Building catalog, layout types, validation logic
src/canvas/    — PixiJS rendering (grid, sprites, interactions)
src/ui/        — React components (sidebar, toolbar, prompt panel, settings)
src/ai/        — LLM integration (system prompt builder, API caller)
src/export/    — Deeplink encoder, JSON export
src/utils/     — Constants, colors, helpers
server/        — Express API proxy for Anthropic
