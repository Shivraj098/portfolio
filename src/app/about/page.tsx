import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <section className="shell py-20">
      <h1 className="font-display text-5xl">About</h1>
      <p className="mt-4 text-muted">This page is being prepared.</p>
    </section>
  );
}
