# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

UIGen is an AI-powered React component generator with live preview. It uses Claude AI to generate React components in real-time within a virtual file system, allowing users to iterate on component designs without writing files to disk.

## Development Commands

### Setup
```bash
npm run setup
```
Installs dependencies, generates Prisma client, and runs database migrations. Run this after cloning or when database schema changes.

### Development Server
```bash
npm run dev
```
Starts Next.js development server with Turbopack on http://localhost:3000. Requires `NODE_OPTIONS='--require ./node-compat.cjs'` (automatically set in script).

### Background Development Server
```bash
npm run dev:daemon
```
Starts dev server in background, writing output to `logs.txt`.

### Testing
```bash
npm test
```
Runs Vitest test suite. Tests are located in `__tests__` directories alongside components.

### Database
```bash
npm run db:reset
```
Resets the SQLite database and re-runs migrations. Useful for development but destroys all data.

### Build & Production
```bash
npm run build
npm start
```

## Architecture

### Core Concept: Virtual File System

The application's central feature is a **virtual file system** (`src/lib/file-system.ts`) that exists only in memory. Files are never written to disk during component generation. The VFS:
- Maintains a tree structure of files and directories
- Serializes/deserializes to JSON for persistence in database
- Supports standard operations (create, read, update, delete, list)
- Powers the live preview and code editor views

### AI-Powered Generation Flow

1. **Chat Interface** (`src/components/chat/`) - User describes desired component
2. **API Route** (`src/app/api/chat/route.ts`) - Streams response from Claude using Vercel AI SDK
3. **AI Tools** (`src/lib/tools/`) - Claude uses two custom tools:
   - `str_replace_editor` - Edits file content via string replacement
   - `file_manager` - Creates, deletes, lists files in VFS
4. **System Prompt** (`src/lib/prompts/generation.tsx`) - Instructs Claude on React/TypeScript conventions and tool usage
5. **Provider** (`src/lib/provider.ts`) - Handles Claude API configuration or falls back to mock provider if no API key

### Data Model (Prisma + SQLite)

The database schema is defined in `prisma/schema.prisma`. Reference it anytime you need to understand the structure of data stored in the database.

- **User** - Email/password authentication
- **Project** - Contains serialized messages and VFS state (`messages` and `data` are JSON strings)
- Database output configured to `src/generated/prisma` (non-standard location)

### Next.js App Router Structure

- `/` - Landing page with project list or anonymous start
- `/[projectId]` - Main application with split view (chat + preview/code tabs)
- `/api/chat` - Streaming endpoint for AI generation
- Middleware (`src/middleware.ts`) protects API routes requiring authentication

### Server Actions (`src/actions/`)

Server actions handle database operations:
- `create-project` - Creates new project (anonymous or authenticated)
- `get-project` - Retrieves project with messages and file data
- `get-projects` - Lists user's projects
- Uses `index.ts` for action wrapper with error handling

### Authentication

JWT-based auth (`src/lib/auth.ts`) with httpOnly cookies. Anonymous users can create projects that persist in session via `anon-work-tracker.ts` using session tokens.

## Key Patterns

### Component Generation
When Claude generates components, it creates files in VFS using the `file_manager` tool and edits them with `str_replace_editor`. The frontend polls or streams updates to refresh the preview iframe.

### Mock Provider Fallback
If `ANTHROPIC_API_KEY` is not set, a mock provider returns static code instead of using Claude. Useful for testing infrastructure without API costs.

### TypeScript + React 19 + Tailwind v4
- Use TypeScript strict mode
- React 19 features (use client/server components appropriately)
- Tailwind CSS v4 with `@tailwindcss/postcss`
- shadcn/ui components in `src/components/ui/`

### Testing Strategy
React Testing Library + Vitest. Focus tests on chat components (`src/components/chat/__tests__/`).

## Code Style

- **Comments**: Use comments sparingly. Only comment complex code where the logic is non-obvious. Well-named functions and variables should make most code self-explanatory.

## Important Notes

- **Node Compatibility**: The `node-compat.cjs` shim is required for all npm scripts due to dependencies
- **Prisma Client**: Generated to non-standard location (`src/generated/prisma`) - do not move without updating schema
- **API Key Optional**: Application runs without `ANTHROPIC_API_KEY`, returning static mock responses
- **Turbopack**: Development uses Next.js Turbopack for faster builds
