import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

export function Contact({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section className="shell grid gap-10 border-t border-line py-16 md:grid-cols-2">
      <div>
        <Heading className="font-display text-4xl">Contact</Heading>
        {site.openToOpportunities && <p className="mt-4 text-muted">{site.availability}</p>}
        <p className="mt-4">
          <a className="text-accent" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
        <p className="mt-2">
          <a className="text-accent" href={site.linkedin}>
            LinkedIn
          </a>
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
