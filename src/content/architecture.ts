type Part = { name: string; role: string; concept: string; path: string };
export type Architecture = { repo: string; parts: Part[]; links: [number, number][] };

// prettier-ignore
export const architecture: Record<"realtime-canvas" | "authstack" | "inferrio", Architecture> = {
  "realtime-canvas": {
    repo: "Realtime-Canvas",
    links: [[0, 1], [1, 2], [1, 3]],
    parts: [
      { name: "Browser client", path: "client/src", role: "Draws the board and sends each edit as an operation, showing it before the server confirms.", concept: "Optimistic updates feel instant, but the client must be able to reconcile or undo what the server rejects." },
      { name: "WebSocket server", path: "server/src", role: "Validates operations, puts them in order and broadcasts them to the room.", concept: "A WebSocket keeps a two-way connection open. A central orderer is simpler than peer-to-peer merging but must be reachable." },
      { name: "Operation log", path: "server/src", role: "Stores operations in SQLite so a reconnecting client can receive what it missed.", concept: "An append-only log makes replay straightforward. It grows, so it needs snapshots or limits." },
      { name: "Shared reconciliation", path: "shared/src/reconcile.ts", role: "The same applyOp function resolves edits, field by field.", concept: "A last-writer-wins register keeps the newest value. Logical clocks decide what newest means; one concurrent write is lost." },
    ],
  },
  authstack: {
    repo: "AuthStack",
    links: [[0, 1], [1, 2], [1, 3]],
    parts: [
      { name: "React client", path: "client/src", role: "Keeps the access token in memory and relies on an HttpOnly cookie to refresh it.", concept: "Keeping tokens out of web storage limits what injected scripts can read, at the cost of a refresh on reload." },
      { name: "Express API", path: "server/src", role: "Handles sign-in, OAuth, MFA, sessions and role checks.", concept: "Authentication proves who someone is. Authorization decides what they may do." },
      { name: "PostgreSQL", path: "server/prisma/schema.prisma", role: "Holds users, roles, refresh token records and audit logs.", concept: "A stored token record makes a session revocable, which a signed token alone is not." },
      { name: "Redis", path: "server/src/config/redis.ts", role: "Backs rate limits, lockouts and the access token blocklist.", concept: "A shared in-memory store is fast and supports expiry, but is one more service that can fail." },
    ],
  },
  inferrio: {
    repo: "Inferrio",
    links: [[0, 1], [0, 2], [2, 3]],
    parts: [
      { name: "Workload form", path: "src/components/home-flow.tsx", role: "Collects workloads and loads the cost engine only when asked.", concept: "Deferring code until it is needed keeps the first page load small." },
      { name: "Cost engine", path: "src/lib/engine/analyze.ts", role: "Deterministic pricing comparison, run in the browser and again on the server for shared reports.", concept: "Pure functions give the same output for the same input, so they are easy to test and reuse." },
      { name: "Report API", path: "src/lib/report/create-report.ts", role: "Recomputes the analysis from the submitted workloads before saving it.", concept: "A server should not trust results calculated by a client." },
      { name: "Report store", path: "src/lib/report/store.ts", role: "Saves shareable reports in Supabase Postgres.", concept: "A random public identifier allows sharing without accounts, so the report must hold nothing private." },
    ],
  },
};
