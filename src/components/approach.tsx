const toolkit = [
  ["Languages", "TypeScript, JavaScript, SQL"],
  ["Frontend", "React, Next.js App Router, Tailwind CSS, HTML, CSS"],
  [
    "Backend and security",
    "Node.js, Express, REST, WebSockets, SSE, OAuth 2.0 with PKCE, TOTP, RBAC",
  ],
  ["Data", "PostgreSQL, MongoDB, Redis, SQLite, Prisma, Mongoose"],
  ["Testing", "Vitest, Testing Library, Playwright, Supertest"],
  ["Tools", "Git, GitHub Actions, Docker, Vercel, Render, Supabase, Postman"],
  ["AI-assisted development", "Claude, ChatGPT, Kiro, with the output reviewed and tested"],
];

const principles = [
  ["Correctness and reliability", "Behave predictably, including when things fail."],
  ["Simplicity and maintainability", "Prefer the design the next reader can follow."],
  ["Scalability and performance", "Treat them as deliberate choices, guided by real constraints."],
  ["Testability and observability", "Make behaviour something you can check."],
  ["Pragmatic execution", "Let product needs decide how much engineering is enough."],
];

export function Approach() {
  return (
    <>
      {[
        ["Technical toolkit", toolkit] as const,
        ["Engineering principles", principles] as const,
      ].map(([title, rows]) => (
        <section key={title} className="shell border-t border-line py-16">
          <h2 className="font-display text-3xl">{title}</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {rows.map(([term, text]) => (
              <div key={term}>
                <dt className="font-medium">{term}</dt>
                <dd className="mt-1 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </>
  );
}
