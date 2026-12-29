import type { Metadata } from "next";
import blocks from "@/content/resume.json";

export const metadata: Metadata = { title: "Resume", alternates: { canonical: "/resume" } };

const styles: Record<string, string> = {
  h: "mt-10 text-2xl font-medium",
  sub: "mt-5 font-medium",
  li: "mt-2 ml-5 list-item text-muted",
  p: "mt-2 text-muted",
};

export default function Page() {
  return (
    <article className="shell max-w-3xl py-20">
      <h1 className="font-display text-5xl">Resume</h1>
      <a
        href="/Shivraj_Singh_Resume.pdf"
        download
        className="mt-6 inline-block rounded-md bg-accent px-5 py-3 font-medium text-bg"
      >
        Download PDF
      </a>
      <div className="mt-10">
        {blocks.map(([kind, text], index) => {
          const Tag = kind === "h" ? "h2" : kind === "sub" ? "h3" : "p";
          return (
            <Tag key={index} className={styles[kind]}>
              {text}
            </Tag>
          );
        })}
      </div>
    </article>
  );
}
