import Image from "next/image";
import { About } from "@/components/about";
import { Entry, EntrySection } from "@/components/entry";
import { ProjectEntry } from "@/components/project-entry";
import { Results } from "@/components/results";
import { PATENTS, PROJECTS, SITE } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <section className="wrap grid gap-x-16 gap-y-10 pt-10 sm:pt-16 md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="self-center">
          <h1 className="title-1">{SITE.headline}</h1>
          <p className="mt-6 max-w-[38rem] text-lg sm:text-xl sm:leading-normal">
            I’m {SITE.name}, a senior software engineer. {SITE.intro}
          </p>
          <p className="mt-4 max-w-[38rem] text-muted-foreground">{SITE.next}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
            <a
              href={`mailto:${SITE.email}`}
              className="bg-primary px-6 py-3 text-center font-semibold text-primary-foreground hover:bg-foreground hover:text-background max-sm:basis-full"
            >
              Email me
            </a>
            <a href={SITE.resumeUrl} className="link py-3">
              Resume
            </a>
            {SITE.social.map((s) => (
              <a key={s.label} href={s.href} className="link py-3">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <figure>
          <Image
            src="/portrait.jpg"
            alt="Weon on a beach in a blue jacket, smiling"
            width={1000}
            height={1065}
            priority
            sizes="(min-width: 64rem) 22rem, (min-width: 48rem) 17rem, 100vw"
            className="aspect-square w-full object-cover md:aspect-[4/5]"
          />
          <figcaption className="meta mt-3">{SITE.location}</figcaption>
        </figure>
      </section>

      <Results />

      <EntrySection title="Projects" more={{ href: "/projects", label: "All projects" }}>
        {PROJECTS.map((p) => (
          <ProjectEntry key={p.title} project={p} />
        ))}
      </EntrySection>

      <EntrySection
        id="patents"
        title="Patents"
        intro="Two US patents from my time at IBM, which owns them. I’m one of three inventors on each."
      >
        {PATENTS.map((p) => (
          <Entry key={p.number} when={p.granted} title={p.title} href={p.href}>
            <p>{p.summary}</p>
            <p className="meta">{p.number}</p>
          </Entry>
        ))}
      </EntrySection>

      <About />
    </>
  );
}
