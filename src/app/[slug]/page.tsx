import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalPages } from "@/lib/legal";
import { photoCredits } from "@/lib/home";
import { shareMetadata } from "@/lib/share";

/* The four legal pages. The presentation pages of the old site now live on the home page (vercel.json redirects them). */

type LegalPageProps = { params: Promise<{ slug: string }> };

function findPage(slug: string) {
  const page = legalPages.find((candidate) => candidate.slug === slug);
  if (!page) notFound();
  return page;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return legalPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = findPage(slug);
  const title = `${page.kicker} | SPS-CARBON`;
  return { title, description: page.description, alternates: { canonical: `/${slug}` }, ...shareMetadata(title, page.description) };
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params;
  const page = findPage(slug);
  const sections =
    slug === "mentions-legales"
      ? [...page.sections, { id: "photographies", title: "Photographies", body: photoCredits, bullets: undefined }]
      : page.sections;
  return (
    <main id="main" className="legal">
      <header className="legal-head">
        <h1 className="headline">{page.title}</h1>
        <p>{page.description}</p>
      </header>
      {sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
          <h2 id={`${section.id}-title`}>{section.title.replace(/^\d{2} · /, "").replace(" · ", " : ")}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul>
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </main>
  );
}
