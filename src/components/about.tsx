import { ABOUT, EDUCATION } from "@/data/site";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-semibold sm:text-3xl">About</h2>
      <div className="mt-6 grid gap-10 md:grid-cols-3 md:gap-8">
        <div className="max-w-2xl space-y-4 text-base md:order-2 md:col-span-2">
          {ABOUT.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="grid gap-6 pt-4 sm:grid-cols-2">
            {ABOUT.audiences.map((a) => (
              <div key={a.title}>
                <h3 className="font-semibold">{a.title}</h3>
                <p className="mt-1 text-muted-foreground">{a.body}</p>
                <a
                  href={a.link.href}
                  {...(a.link.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  className="mt-2 inline-block underline underline-offset-4"
                >
                  {a.link.label}
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="md:order-1">
          <h3 className="font-semibold">Education</h3>
          <p className="mt-1">{EDUCATION.degree}</p>
          <p className="text-sm text-muted-foreground">{EDUCATION.minors}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {EDUCATION.school}, {EDUCATION.location}
          </p>
          <p className="text-sm text-muted-foreground">{EDUCATION.period}</p>
        </div>
      </div>
    </section>
  );
}
