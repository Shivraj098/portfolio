const gh = "https://github.com/Shivraj098";

export const flagships = [
  {
    slug: "realtime-canvas",
    name: "Realtime Canvas",
    summary:
      "A collaborative whiteboard you join by link, built to production engineering standards.",
    challenge: "Keeping everyone’s board consistent when people edit the same shape at once.",
    stack: ["TypeScript", "React", "Node.js", "WebSockets", "SQLite"],
    repo: `${gh}/Realtime-Canvas`,
    contribution: {
      title: "Conflict resolution per field",
      problem:
        "Two people can change one shape at the same moment, and their messages can arrive late. Replacing the whole shape would throw away unrelated edits.",
      approach:
        "Every field remembers the Hybrid Logical Clock stamp of its last write, and an update applies only to fields it is newer than. One person’s move and another’s recolour both survive. The same function is shared by client and server.",
      limit:
        "Concurrent writes to the same field keep only the later one. This relies on a server that orders operations and is not a general peer-to-peer CRDT.",
    },
  },
  {
    slug: "authstack",
    name: "AuthStack",
    summary: "Account security end to end: OAuth with PKCE, TOTP MFA, sessions and roles.",
    challenge: "Noticing when a refresh token that was already used comes back.",
    stack: ["TypeScript", "Express", "PostgreSQL", "Redis", "Prisma"],
    repo: `${gh}/AuthStack`,
    contribution: {
      title: "Refresh token reuse detection",
      problem:
        "A stolen refresh token looks valid to a server that only checks its signature and expiry.",
      approach:
        "Tokens rotate on use. Presenting an already revoked token is treated as a replay: the user’s sessions are revoked and they must sign in again.",
      limit:
        "A legitimate client that replays an old token is signed out too. That is the price of failing safely.",
    },
  },
  {
    slug: "inferrio",
    name: "Inferrio",
    summary:
      "A working tool that estimates LLM API spend and shows where teams could save. Started as a take-home assignment.",
    challenge: "Recommending a cheaper model only when the arithmetic really supports it.",
    stack: ["TypeScript", "Next.js", "Supabase", "Gemini API", "Vitest"],
    repo: `${gh}/Inferrio`,
    contribution: {
      title: "Guarding the routing recommendation",
      problem:
        "A batch discount could make a routed model look cheaper even when its list-price economics were worse.",
      approach:
        "A route is considered only if the smaller model is cheaper at list price for the share of requests it would take. Randomised invariant tests check that savings stay non-negative and add up.",
      limit:
        "The share of easy requests is an assumption, and provider prices change, so results are estimates.",
    },
  },
] as const;

export const aiNote =
  "Built with AI tools as part of the workflow: discussing architecture, writing some of the code, reviewing it and writing tests. I stay responsible for what ships.";

export const additionalWork = [
  {
    name: "DealRoom",
    summary: "Founder and investor workspace with due diligence and persistent live messaging.",
    href: `${gh}/dealroom`,
  },
  {
    name: "TaskFlow",
    summary: "Team task management with roles and real-time updates.",
    href: `${gh}/task-manager`,
  },
  {
    name: "RoundQuanta",
    summary: "Workload estimator for early system design reasoning.",
    href: `${gh}/RoundQuanta`,
  },
];

export const engineeringWork = [
  {
    name: "Resumable realtime conversation",
    summary:
      "Caygnus Product Engineering Challenge, a technical assignment: a streamed reply that recovers after disconnects, with patterns that apply to production chat products.",
    href: "/engineering/resumable-conversation",
  },
];
