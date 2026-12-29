import Link from "next/link";
import { Lifecycle } from "@/components/lifecycle";
import { Approach } from "@/components/approach";
import { Contact } from "@/components/contact";
import { ArticleList, Exploring } from "@/components/notebook";
import { getArticles } from "@/lib/notebook";
import { Work } from "@/components/work";
import { site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="shell grid items-center gap-14 py-16 lg:grid-cols-[1.35fr_1fr] lg:py-24">
        <div>
          <h1 className="max-w-4xl font-display text-5xl leading-[1.02] text-balance sm:text-6xl">
            Building products. Solving the hard problems behind them.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            I’m a <strong className="font-medium text-text">{site.role}</strong>. I work across the
            stack to turn product ideas into working software, with particular attention to backend
            architecture, system design, and the engineering decisions that make systems reliable
            and maintainable.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/#work" className="rounded-md bg-accent px-5 py-3 font-medium text-bg">
              Explore selected work
            </Link>
            <Link href="/resume" className="rounded-md border border-line px-5 py-3 font-medium">
              View resume
            </Link>
          </div>
          {site.openToOpportunities && (
            <p className="mt-8 text-sm text-muted">Open to opportunities</p>
          )}
        </div>
        <Lifecycle />
      </section>
      <Work />
      <Approach />
      <section className="shell border-t border-line py-16">
        <h2 className="font-display text-3xl">About</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Building projects is how I made sense of software, and backend work is what made me
          curious about what happens beneath the interface.
        </p>
        <Link href="/about" className="mt-4 inline-block text-accent">
          More about me
        </Link>
      </section>
      <section className="shell border-t border-line py-16">
        <h2 className="mb-8 font-display text-3xl">Engineering Notebook</h2>
        <ArticleList
          articles={getArticles()
            .filter((article) => article.featured)
            .slice(0, 3)}
        />
        <Exploring />
      </section>
      <Contact />
    </>
  );
}
