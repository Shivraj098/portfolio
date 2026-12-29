import type { Metadata } from "next";
import { Contribution } from "@/components/contribution";
import excerpts from "@/content/excerpts.json";

export const metadata: Metadata = {
  title: "Resumable realtime conversation",
  alternates: { canonical: "/engineering/resumable-conversation" },
};

const repo = "https://github.com/Shivraj098/product-engineer-ps";

export default function Page() {
  return (
    <article className="shell py-20">
      <p className="text-muted">Caygnus Product Engineering Challenge, a technical assignment</p>
      <h1 className="mt-2 font-display text-5xl">Resumable realtime conversation</h1>
      <p className="mt-6 max-w-2xl leading-relaxed">
        A generated reply streams to the browser over Server-Sent Events and recovers after a
        disconnect or reload. The server pushes and the client resumes from a cursor, so a one-way
        stream is enough.
      </p>
      <a href={`${repo}/blob/main/SUBMISSION.md`} className="mt-4 inline-block text-accent">
        Read the submission
      </a>
      <Contribution
        title="One loop for replay and live delivery"
        problem="Handling stored history and new events in separate paths leaves a gap where an event can be lost or sent twice."
        approach="Every chunk is stored before anyone is notified. A single cursor reads from the store, and waits only when there is nothing new."
        limit="It runs in one process with SQLite and an in-memory notifier, with no authentication, rate limiting or cancellation. A restart marks unfinished runs as failed and keeps the partial text."
        excerpt={excerpts.caygnus}
      />
      <section className="mt-16 max-w-3xl">
        <h2 className="font-display text-3xl">Evidence</h2>
        <p className="mt-3 text-muted">
          Checked on 26 December 2026: 241 tests passed, and the benchmark delivered 41 events with
          none missing or duplicated across one reconnect.
        </p>
        <h2 className="mt-10 font-display text-3xl">AI-assisted development</h2>
        <p className="mt-3 text-muted">
          Claude and ChatGPT helped with analysing the brief, designing the architecture and API,
          improving the implementation and writing tests.
        </p>
      </section>
    </article>
  );
}
