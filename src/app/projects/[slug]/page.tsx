import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { overview } from "@/content/overview";
import { evidence } from "@/content/evidence";
import { Contribution } from "@/components/contribution";
import { more } from "@/content/more";
import { Diagram } from "@/components/diagram";
import { architecture } from "@/content/architecture";
import { CodeExcerpt } from "@/components/code-excerpt";
import { Screenshot } from "@/components/screenshot";
import { screenshots } from "@/content/screenshots";
import excerpts from "@/content/excerpts.json";
import { aiNote, flagships } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return flagships.map(({ slug }) => ({ slug }));
}

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return flagships.find((project) => project.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  return {
    title: project?.name,
    description: project?.summary,
    alternates: { canonical: `/projects/${project?.slug}` },
  };
}

export default async function CaseStudy({ params }: Props) {
  const project = await find(params);
  if (!project) notFound();
  const { contribution } = project;
  const facts = overview[project.slug];
  const sections = [
    ["The problem", contribution.problem],
    ["The approach", contribution.approach],
    ["Trade-offs and limits", contribution.limit],
    ["AI-assisted development", aiNote],
  ];

  return (
    <article className="shell py-20">
      <h1 className="font-display text-6xl">{project.name}</h1>
      <p className="mt-4 max-w-2xl text-lg">{project.summary}</p>
      <p className="mt-4 font-mono text-sm text-muted">{project.stack.join(", ")}</p>
      <a href={project.repo} className="mt-4 inline-block text-accent">
        {project.name} repository
      </a>
      {facts.live && (
        <a href={facts.live} className="mt-4 ml-6 inline-block text-accent">
          Open the live project
        </a>
      )}
      <dl className="mt-8 grid max-w-2xl gap-4">
        {[
          ["My role", facts.role],
          ["Status", facts.status],
          ["Problem and requirements", facts.problem],
        ].map(([term, text]) => (
          <div key={term}>
            <dt className="font-medium">{term}</dt>
            <dd className="mt-1 text-muted">{text}</dd>
          </div>
        ))}
      </dl>
      <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-6 text-sm">
        <a href="#architecture">Architecture</a>
        <a href="#contribution">Main contribution</a>
        <a href="#testing">Testing and next steps</a>
      </nav>
      <div className="mt-10 grid max-w-4xl gap-10">
        {screenshots[project.slug].map(([name, caption]) => (
          <figure key={name}>
            <Screenshot name={name} alt={caption} />
            <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
          </figure>
        ))}
      </div>
      <section id="architecture" className="mt-16 max-w-4xl">
        <h2 className="mb-6 font-display text-4xl">How it fits together</h2>
        <Diagram
          {...architecture[project.slug]}
          sha={excerpts[project.slug].url.split("/blob/")[1].slice(0, 40)}
        />
      </section>
      <div id="contribution" className="mt-14 max-w-2xl">
        <h2 className="font-display text-4xl">{contribution.title}</h2>
        {sections.map(([title, body]) => (
          <section key={title} className="mt-8">
            <h3 className="font-medium">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{body}</p>
          </section>
        ))}
      </div>
      <div className="mt-10 max-w-3xl">
        <CodeExcerpt {...excerpts[project.slug]} />
      </div>
      <Contribution {...more[project.slug]} excerpt={excerpts[`${project.slug}-more`]} />
      <section id="testing" className="mt-16 max-w-3xl">
        <h2 className="font-display text-4xl">Testing and next steps</h2>
        <p className="mt-4 text-muted">{evidence[project.slug].testing}</p>
        <p className="mt-3 text-muted">{evidence[project.slug].next}</p>
      </section>
    </article>
  );
}
