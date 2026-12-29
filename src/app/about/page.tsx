import type { Metadata } from "next";
import { Exploring } from "@/components/notebook";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

const examples = [
  [
    "Correctness and reliability",
    "Realtime Canvas resolves edits field by field, so unrelated changes survive.",
  ],
  [
    "Simplicity and maintainability",
    "Its client and server share one function for applying operations.",
  ],
  [
    "Scalability and performance",
    "Saved room snapshots mean loading replays only the newer operations.",
  ],
  [
    "Testability and observability",
    "Inferrio states rules about its arithmetic and tests them on generated input.",
  ],
  [
    "Pragmatic execution",
    "The Caygnus stream uses Server-Sent Events because one direction was enough.",
  ],
];

const sections = [
  [
    "My story",
    "I’m a 2026 graduate in AI and ML. When I started, software felt like a huge landscape of tools and concepts. Building projects gave me a practical way to make sense of it.",
    "Backend work made me curious about what happens beneath the interface. Each new problem added confidence, and drew me towards how real products are designed, run and maintained.",
  ],
  [
    "Engineering philosophy",
    "I want to understand a problem before choosing a solution. Correct behaviour comes first, then a design that stays understandable as it grows. Performance and scale are deliberate decisions, and product needs decide how much is enough.",
  ],
  [
    "Technical interests",
    "Backend architecture, system design, real-time communication, data management, reliability, security and maintainability.",
  ],
];

export default function Page() {
  return (
    <article className="shell max-w-3xl py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.name,
            jobTitle: site.role,
            sameAs: [site.github, site.linkedin],
          }),
        }}
      />
      <h1 className="font-display text-5xl">About</h1>
      {sections.map(([title, ...paragraphs]) => (
        <section key={title} className="mt-12">
          <h2 className="font-display text-3xl">{title}</h2>
          {paragraphs.map((text) => (
            <p key={text} className="mt-4 leading-relaxed text-muted">
              {text}
            </p>
          ))}
        </section>
      ))}
      <section className="mt-12">
        <h2 className="font-display text-3xl">Principles in practice</h2>
        <dl className="mt-4 grid gap-4">
          {examples.map(([term, text]) => (
            <div key={term}>
              <dt className="font-medium">{term}</dt>
              <dd className="mt-1 text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Exploring heading="h2" />
    </article>
  );
}
