# Travel Itinerary Planner

## Overview

AI-powered travel itinerary generator that creates personalized day-by-day travel plans. Users input their trip details (origin, destination, duration, budget, travel style, preferences) and receive a comprehensive itinerary with activities, dining recommendations, accommodation options, and local expertise tips.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **API framework**: Express 5
- **AI**: OpenAI (via Replit AI Integrations) - gpt-5.2 for itinerary generation
- **Database**: PostgreSQL + Drizzle ORM (available but not actively used)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Fonts**: Playfair Display (serif), Plus Jakarta Sans (sans)

## Architecture

- `artifacts/travel-itinerary-planner/` — React + Vite frontend at `/`
- `artifacts/api-server/` — Express API at `/api`
  - `POST /api/itinerary/generate` — generates travel itinerary via OpenAI
- `lib/api-spec/` — OpenAPI spec (source of truth)
- `lib/api-client-react/` — Generated React Query hooks
- `lib/api-zod/` — Generated Zod validation schemas
- `lib/integrations-openai-ai-server/` — OpenAI SDK client integration

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
