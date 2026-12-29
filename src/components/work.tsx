import Link from "next/link";
import { screenshots } from "@/content/screenshots";
import { Screenshot } from "./screenshot";
import { additionalWork, engineeringWork, flagships } from "@/content/projects";

type Item = { name: string; summary: string; href: string };

function List({ title, items }: { title: string; items: Item[] }) {
  return (
    <section className="shell border-t border-line py-16">
      <h2 className="font-display text-3xl">{title}</h2>
      <ul className="mt-8 grid gap-8 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.name}>
            <a href={item.href} className="font-medium text-accent">
              {item.href.startsWith("/") ? `${item.name} case study` : `${item.name} on GitHub`}
            </a>
            <p className="mt-2 text-muted">{item.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Work() {
  return (
    <>
      <section id="work" className="shell scroll-mt-8 border-t border-line py-20">
        <h2 className="font-display text-4xl">Selected work</h2>
        {flagships.map((project) => (
          <article
            key={project.slug}
            className="grid gap-6 border-b border-line py-14 last:border-0 lg:grid-cols-2 lg:gap-16"
          >
            <div>
              <h3 className="font-display text-5xl">{project.name}</h3>
              <p className="mt-4 text-lg">{project.summary}</p>
            </div>
            <div className="text-muted">
              <p>{project.challenge}</p>
              <p className="mt-4 font-mono text-sm">{project.stack.join(", ")}</p>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-6 inline-block font-medium text-accent"
              >
                Read the {project.name} case study
              </Link>
            </div>
            <div className="lg:col-span-2">
              <Screenshot
                name={screenshots[project.slug][0][0]}
                alt={screenshots[project.slug][0][1]}
              />
            </div>
          </article>
        ))}
      </section>
      <List title="Additional work" items={additionalWork} />
      <List title="Engineering work" items={engineeringWork} />
    </>
  );
}
