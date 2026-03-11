# User Relationship Manager — Suggestions & Documentation

> **Refactored:** March 8, 2026
> **Version:** 2.0.0

---

## Table of Contents

1. [What Changed (Refactoring Summary)](#1-what-changed)
2. [New Project Structure](#2-new-project-structure)
3. [Setup & Running](#3-setup--running)
4. [API Reference](#4-api-reference)
5. [Bugs Fixed](#5-bugs-fixed)
6. [Architecture Decisions](#6-architecture-decisions)
7. [Further Suggestions & Improvements](#7-further-suggestions--improvements)
8. [Tech Debt Remaining](#8-tech-debt-remaining)

---

## 1. What Changed

### Backend — Complete Restructure

| Before | After | Why |
|--------|-------|-----|
| Single `controller/nodes.ts` handling everything | Separate `modules/user/` and `modules/relation/` | Each domain has its own model, repository, service, controller, routes, validation, and types |
| Model + CRUD in one file (`models/nodes.ts`) | Split into `user.model.ts` (schema) + `user.repository.ts` (DB ops) | Single Responsibility — schema definition and data access are separate concerns |
| Service layer only for `createUser` and `getAllUsers` | Full service layer for ALL operations | Business logic lives in services, controllers only handle HTTP |
| No input validation | Zod schemas on every route | Malformed data is rejected before reaching the database |
| No global error handling | Centralized `globalErrorHandler` middleware + `AppError` class | Consistent error responses, no duplicated try/catch formatting |
| `any` everywhere, `String`/`Boolean` wrapper types | Proper TypeScript interfaces throughout | Real type safety across the entire codebase |
| `friends[]` array duplicating relation data | Removed `friends[]` — popularity derived from Relations collection | Single source of truth, no data drift |
| `dburl` env var with dead validation code | Validated env with Zod (`MONGODB_URI`, `DATABASE_NAME`, etc.) | App fails fast on startup if env is misconfigured |
| Relation `from`/`to` stored as plain `String` | `Schema.Types.ObjectId` with `ref: 'User'` + compound index | Referential integrity, faster queries |
| `index.ts` mixing app setup + server start | `app.ts` (Express config) + `server.ts` (bootstrap) | Testable — import `app` without starting server |
| Typos: "created reation", "errResonseHandler" | All fixed | Professionalism |

### Frontend — Complete Restructure

| Before | After | Why |
|--------|-------|-----|
| PascalCase directories (`Form/`, `Graph/`, `UI/`) | Lowercase (`form/`, `graph/`, `ui/`) | Consistent convention |
| Prop drilling `refresh`/`setRefresh` boolean | `GraphContext` + `useGraph()` hook with counter-based refresh | No prop drilling, no missed refreshes |
| `alert()` / `prompt()` / `window.confirm()` | Toast notifications + `ConfirmDialog` modal | Modern UX, no browser-native popups |
| Delete user by typing ID in `prompt()` | Dropdown select from user list + confirmation modal | Users don't need to know IDs |
| Empty `Button.tsx`, `Input.tsx`, `Modal.tsx` | Fully implemented reusable component library | Consistent design, DRY |
| All inline styles | CSS Modules + CSS custom properties | Theming, performance, maintainability |
| Single `api.ts` with `any` types | `client.ts` + `userApi.ts` + `relationApi.ts` with full types | Type-safe API layer |
| `$push: { hobbies: hobby }` bug | Dedicated `PATCH /api/users/:id/hobbies` endpoint | Correct hobby addition with server-side popularity recalculation |
| Legend colors hardcoded (wrong) | Legend uses `getNodeColor()` dynamically | Legend matches actual node colors |
| `reactflow` import style | Same (v11) — upgrade to `@xyflow/react` v12 is suggested below | Kept stable for now |

---

## 2. New Project Structure

### Backend

```
backend/src/
├── app.ts                          # Express app (middleware, routes)
├── server.ts                       # Bootstrap (DB connect, listen)
├── config/
│   ├── database.ts                 # MongoDB connection
│   └── environment.ts              # Zod-validated env vars
├── middleware/
│   ├── cors.ts                     # CORS configuration
│   ├── errorHandler.ts             # Global error handler + AppError
│   └── validate.ts                 # Zod validation middleware
├── modules/
│   ├── user/
│   │   ├── user.types.ts           # IUser, CreateUserInput, UpdateUserInput
│   │   ├── user.model.ts           # Mongoose schema only
│   │   ├── user.repository.ts      # DB CRUD operations
│   │   ├── user.service.ts         # Business logic + popularity
│   │   ├── user.controller.ts      # HTTP request handlers
│   │   ├── user.routes.ts          # Route definitions
│   │   └── user.validation.ts      # Zod schemas
│   └── relation/
│       ├── relation.types.ts
│       ├── relation.model.ts
│       ├── relation.repository.ts
│       ├── relation.service.ts
│       ├── relation.controller.ts
│       ├── relation.routes.ts
│       └── relation.validation.ts
├── routes/
│   └── index.ts                    # Route aggregator + /api/graph
└── shared/
    ├── types/
    │   └── response.ts             # ApiResponse interface
    └── utils/
        ├── popularity.ts           # calculatePopularity()
        └── responseHelper.ts       # sendResponse()
```

### Frontend

```
frontend/src/
├── main.tsx                        # Entry point with providers
├── App.tsx                         # Root component
├── api/
│   ├── client.ts                   # Base fetch with typed responses
│   ├── userApi.ts                  # User CRUD endpoints
│   └── relationApi.ts              # Relation + graph endpoints
├── types/
│   ├── api.ts                      # ApiResponse<T>
│   ├── user.ts                     # IUser, CreateUserInput, UpdateUserInput
│   └── relation.ts                 # IRelation
├── context/
│   └── GraphContext.tsx             # Centralized state + actions
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   └── layout.module.css
│   ├── graph/
│   │   ├── GraphCanvas.tsx         # ReactFlow wrapper
│   │   ├── UserNode.tsx            # Custom node component
│   │   ├── PopularityLegend.tsx    # Dynamic color legend
│   │   └── graph.module.css
│   ├── sidebar/
│   │   ├── Sidebar.tsx
│   │   ├── HobbyList.tsx           # Draggable hobby items
│   │   └── sidebar.module.css
│   ├── user/
│   │   ├── CreateUserForm.tsx      # User creation + deletion
│   │   └── user.module.css
│   └── ui/
│       ├── Button.tsx              # Variants: primary/danger/ghost
│       ├── Input.tsx               # With label + error support
│       ├── Modal.tsx               # Overlay with ESC close
│       ├── ConfirmDialog.tsx       # Confirm/cancel modal
│       ├── Toast.tsx               # Toast provider + useToast()
│       ├── Loader.tsx              # Spinning loader
│       └── ui.module.css
├── styles/
│   ├── variables.css               # CSS custom properties (theme)
│   └── global.css                  # Reset + base styles
└── utils/
    ├── colors.ts                   # getNodeColor()
    └── constants.ts                # HOBBIES list
```

---

## 3. Setup & Running

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Backend

```bash
cd backend

# Copy env file and fill in your values
cp .env.example .env

# Install dependencies
npm install

# Start dev server
npm run dev
```

**Required environment variables (`.env`):**

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/user-relationship-manager
DATABASE_NAME=user-relationship-manager
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

**Optional (`.env`):**

```env
VITE_API_BASE_URL=http://localhost:3000
```

---

## 4. API Reference

### Users

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `GET` | `/api/users` | — | List all users |
| `GET` | `/api/users/:id` | — | Get user by ID |
| `POST` | `/api/users` | `{ username, age, hobbies[] }` | Create user |
| `PUT` | `/api/users/:id` | `{ username?, age?, hobbies[]? }` | Update user |
| `PATCH` | `/api/users/:id/hobbies` | `{ hobby }` | Add hobby to user |
| `DELETE` | `/api/users/:id/hobbies` | `{ hobby }` | Remove hobby from user |
| `DELETE` | `/api/users/:id` | — | Delete user (must have no relations) |

### Relations

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `POST` | `/api/relations` | `{ fromId, toId }` | Create relation |
| `DELETE` | `/api/relations` | `{ fromId, toId }` | Remove relation |

### Graph

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/graph` | Get all users + relations (for ReactFlow) |

### Response Format

All endpoints return:

```json
{
  "status": 200,
  "success": true,
  "errors": false,
  "message": "description",
  "data": { ... }
}
```

---

## 5. Bugs Fixed

| Bug | Fix |
|-----|-----|
| Hobby drag-drop sent `$push` operator — backend spread it as literal key, popularity never recalculated correctly | Created dedicated `PATCH /api/users/:id/hobbies` endpoint; frontend calls `addHobby()` from context |
| `friends[]` array on User and Relations collection were never synced — popularity was always wrong | Removed `friends[]` entirely; popularity is derived from Relations count |
| Boolean refresh toggle (`true → false → true`) could miss updates | Changed to counter-based refresh (`setRefreshCount(c => c + 1)`) |
| Legend colors (hardcoded green/blue/orange/red) didn't match `getNodeColor()` HSL formula | Legend now uses `getNodeColor()` dynamically with representative scores |
| `db.ts` had unreachable `process.exit` (dead code due to `\|\| 'test'` fallback) | Replaced with Zod-validated environment; app fails fast if `MONGODB_URI` missing |
| `databaseName` variable was set but never used in connection string | New `database.ts` properly uses `DATABASE_NAME` via `dbName` option |
| Typos: "created reation", "removed reation", "errResonseHandler" | All corrected |
| `String`/`Boolean` TypeScript wrapper types instead of primitives | All converted to `string`/`boolean` |
| Unused import: `User` in old `graph.ts` route | Removed (file replaced) |

---

## 6. Architecture Decisions

### Why Modular Architecture?

The old flat structure (`controller/nodes.ts` handling users AND relations) doesn't scale. The new modular approach groups everything related to a domain together:

```
modules/user/ → All user-related code in one place
modules/relation/ → All relation-related code in one place
```

Adding a new domain (e.g., `modules/group/`) follows the same pattern.

### Why Repository Pattern?

Separating data access (repository) from business logic (service) means:
- **Swapping databases** requires only changing the repository layer
- **Unit testing** services is easier — mock the repository
- **Complex queries** live in one place, not scattered across services and controllers

### Why Remove `friends[]`?

Having both `friends[]` on User and a Relations collection is a dual-source-of-truth problem. They inevitably drift. Now:
- Relations are the **single source of truth**
- `popularityScore` is recalculated on every create/update/link/unlink
- `friendCount` is derived via `Relation.countDocuments()`

### Why Zod Over Joi?

- Zod is TypeScript-first with excellent type inference
- Smaller bundle, no `@types/` needed
- Can derive TypeScript types from schemas: `z.infer<typeof schema>`
- Better DX with modern editors

### Why Context Over Redux/Zustand?

For this app's complexity, React Context is sufficient. Adding a state management library would be overengineering. If the app grows significantly, Zustand (lightweight) or TanStack Query (for server state) would be the next step.

---

## 7. Further Suggestions & Improvements

### High Priority

| Suggestion | Effort | Impact | Details |
|-----------|--------|--------|---------|
| **Add authentication** | High | High | JWT-based auth with login/register. Protect all endpoints with auth middleware. Consider `passport.js` or a simple JWT strategy. |
| **Add user profile panel** | Medium | High | Click a node → slide-in panel showing full profile, hobbies list, relation count, and actions (edit, delete, manage hobbies). |
| **Add user search** | Low | High | Search bar that highlights/focuses matching nodes in the graph. Filter by name, hobby, or popularity range. |
| **Upgrade to `@xyflow/react` v12** | Medium | Medium | `reactflow` v11 is legacy. V12 (`@xyflow/react`) has improved TypeScript support, better APIs, and active maintenance. |
| **Add request logging** | Low | Medium | Use `morgan` or `pino` for HTTP request logging. Invaluable for debugging in production. |
| **Add `helmet` middleware** | Low | Medium | Security headers (XSS protection, content sniffing prevention, etc.). One-line addition: `app.use(helmet())`. |

### Medium Priority

| Suggestion | Effort | Impact | Details |
|-----------|--------|--------|---------|
| **Relation types/labels** | Medium | Medium | Label relationships (friend, colleague, family, etc.). Add a `type` field to the Relation model and render edge labels. |
| **Mutual friends indicator** | Medium | Medium | When hovering a node, highlight shared connections with a selected node. |
| **Graph layout algorithms** | Medium | Medium | Replace circular layout with force-directed (dagre, elk) for automatic arrangement. ReactFlow supports custom layouts. |
| **Pagination** | Low | Medium | Add `?page=1&limit=20&sort=createdAt` to list endpoints. Essential for scaling beyond ~100 users. |
| **Undo/redo** | High | Low | Track state changes and allow reversing. Complex but great UX. |
| **Dark/light theme toggle** | Low | Low | CSS variables are already in place. Add a toggle that swaps `variables.css` values. |

### Low Priority / Nice to Have

| Suggestion | Effort | Impact | Details |
|-----------|--------|--------|---------|
| **Import/export** | Medium | Low | Import users from CSV/JSON, export graph as image (html-to-image) or data. |
| **Real-time updates** | High | Low | WebSocket/SSE for multi-user collaboration. Socket.io or native WebSocket. |
| **Tests** | Medium | High | Unit tests for services/utils (vitest), integration tests for API (supertest), component tests (React Testing Library). |
| **CI/CD pipeline** | Medium | Medium | GitHub Actions for lint, test, build on every push. Auto-deploy on merge to main. |
| **Docker setup** | Low | Medium | `Dockerfile` + `docker-compose.yml` for consistent local dev (app + MongoDB). |
| **Shared types package** | Medium | Medium | Create a `shared/` workspace package with types used by both frontend and backend. Prevents type drift. |
| **Error boundary** | Low | Low | Wrap the app in a React Error Boundary to catch render errors gracefully. |
| **Responsive design** | Medium | Medium | Mobile-friendly layout with collapsible sidebar and bottom sheet for forms. |

### Code-Level Improvements

1. **Add `strictNullChecks: true`** to `tsconfig.json` — catches many potential runtime errors at compile time.

2. **Extract popularity formula into config** — currently hardcoded (`friendCount + hobbyCount * 0.5`). Make weights configurable so they can be tuned without code changes.

3. **Add rate limiting** — Use `express-rate-limit` to prevent API abuse. Simple setup:
   ```ts
   app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));
   ```

4. **Add request ID** — Generate a UUID per request for tracing through logs.

5. **Health check endpoint** — `GET /health` returning DB connection status, uptime, memory usage.

6. **Graceful shutdown** — Handle `SIGINT`/`SIGTERM` to close DB connection and drain requests before exit.

7. **Edge labels in the graph** — Currently edges are plain lines. Add animated edges, labels, or hover tooltips showing when the relation was created.

8. **Node clustering** — Group users with similar hobbies into visual clusters using sub-flows or colored regions.

---

## 8. Tech Debt Remaining

| Item | Priority | Notes |
|------|----------|-------|
| No tests at all | High | Add at minimum: service layer unit tests, API integration tests |
| `reactflow` v11 (legacy) | Medium | Upgrade to `@xyflow/react` v12 when ready |
| No authentication | High | All endpoints are public |
| No rate limiting | Medium | Add before any deployment |
| Cross-module dependency | Low | `user.service` imports from `relation.repository` — acceptable for now, extract a `PopularityService` if modules grow |
| Hardcoded hobbies list | Low | Move to database or config so users can manage their own hobbies |
| No pagination on list endpoints | Medium | Will matter once user count exceeds ~100 |
| `tsconfig.json` could be stricter | Low | Enable `strictNullChecks`, `noUncheckedIndexedAccess` |

---

> **Next steps:** Set up your `.env` file based on `.env.example`, run `npm install` in both `backend/` and `frontend/`, then start both with `npm run dev`. The old data format (string-based relations) is incompatible with the new ObjectId-based schema — start with a fresh database or run a migration script.
