export const stages = [
  {
    title: "Understand the problem",
    detail: "Requirements, constraints and edge cases, before choosing any tool.",
    example:
      "Realtime Canvas starts from one question: what happens when two people edit the same thing over a network that drops, lags and reorders?",
    slug: "realtime-canvas",
  },
  {
    title: "Design the foundations",
    detail: "Data flow, state, persistence and who has the final say.",
    example:
      "In Realtime Canvas the server decides the order of operations, because two laptops’ clocks can disagree.",
    slug: "realtime-canvas",
  },
  {
    title: "Build and validate",
    detail: "Implement, then test the properties that must always hold.",
    example:
      "Inferrio’s randomised invariant tests exposed a routing recommendation that looked cheaper only because of a batch discount.",
    slug: "inferrio",
  },
  {
    title: "Make it dependable",
    detail: "Failure handling, security and honest limits.",
    example: "AuthStack treats a reused refresh token as a sign of theft and revokes the sessions.",
    slug: "authstack",
  },
];
