import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap justify-between gap-4 py-8 text-sm text-muted">
        <p>{site.name}</p>
        <ul className="flex flex-wrap gap-6">
          <li>
            <a className="hover:text-accent" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <a className="hover:text-accent" href={site.linkedin}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="hover:text-accent" href={site.github}>
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
