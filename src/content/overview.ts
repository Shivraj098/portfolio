// Add a `live` URL only after opening it and confirming that it works.
type Overview = { role: string; status: string; problem: string; live?: string };

export const overview: Record<"realtime-canvas" | "authstack" | "inferrio", Overview> = {
  "realtime-canvas": {
    role: "Personal project, built with AI tools",
    status: "Source public on GitHub",
    problem:
      "People sharing a whiteboard need to see the same board, with no sign-up, even when a connection drops or two edits collide.",
  },
  authstack: {
    role: "Personal project, built with AI tools",
    status: "Source public on GitHub",
    problem:
      "An application needs sign-up, recovery, OAuth, a second factor, revocable sessions and role checks that work together.",
  },
  inferrio: {
    role: "Take-home assignment, built with AI tools",
    status: "Source public on GitHub",
    problem:
      "Teams paying for language models need to know what their workloads cost and whether a cheaper option would still be suitable.",
  },
};
