export const more = {
  "realtime-canvas": {
    title: "Safe retries",
    problem:
      "A client that never saw an acknowledgement sends the operation again. Applying it twice could overwrite someone else’s newer edit.",
    approach:
      "Each operation has an ID that is unique per room. Checking for it, choosing the next sequence number and inserting happen in one transaction.",
    limit:
      "The log is kept in SQLite on one server, so this design does not scale out as it stands.",
  },
  authstack: {
    title: "OAuth with PKCE",
    problem: "An intercepted authorization code should be useless on its own.",
    approach:
      "The server creates a random verifier, sends only its SHA-256 challenge to the provider and keeps the verifier in Redis for ten minutes.",
    limit: "Sign-in depends on Redis being available, and PKCE does not replace the state check.",
  },
  inferrio: {
    title: "A spending cap on the AI intake",
    problem: "A public form that calls a language model can run up cost without limit.",
    approach:
      "An admission step runs before the model call and the actual usage is settled afterwards. The budget ledger reserves a worst-case amount against a daily cap.",
    limit: "Once the cap is reached, visitors fill in the form themselves.",
  },
} as const;
