import Link from "next/link";
import { ABOUT, EDUCATION } from "@/data/site";

export function About() {
  return (
    <section id="about" className="wrap mt-20 sm:mt-28">
      <h2 className="title-2">About</h2>
      <div className="mt-5 grid gap-x-8 gap-y-10 border-t pt-7 lg:grid-cols-[28rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <div className="space-y-4 text-lg lg:col-start-2 lg:row-span-2">
          {ABOUT.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="grid gap-7 sm:max-lg:grid-cols-3 lg:max-w-[24rem] lg:content-start lg:col-start-1 lg:row-start-1">
          {ABOUT.audiences.map((a) => (
            <div key={a.title}>
              <h3 className="title-3">{a.title}</h3>
              <p className="mt-1">{a.body}</p>
              <p className="mt-2">
                <Link href={a.link.href} className="link text-primary">
                  {a.link.label}
                </Link>
              </p>
            </div>
          ))}
          <div>
            <h3 className="title-3">{EDUCATION.school}</h3>
            <p className="mt-1">{EDUCATION.degree}</p>
            <p className="meta">{EDUCATION.minors}</p>
            <p className="meta">{EDUCATION.period}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
