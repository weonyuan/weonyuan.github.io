import { Mark } from "@/components/mark";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer id="contact" className="relative mt-24 overflow-hidden bg-field text-white sm:mt-32">
      <Mark className="absolute -right-16 -bottom-px h-[78%] text-field-mark max-lg:hidden" />
      <div className="wrap relative py-16 sm:py-20">
        <h2 className="title-2">Get in touch</h2>
        <p className="mt-3 max-w-[34rem] text-lg">
          Email is the best way to reach me.
        </p>
        <p className="mt-8">
          <a
            href={`mailto:${SITE.email}`}
            className="link text-[clamp(1.375rem,1rem+2.2vw,2.25rem)] font-bold tracking-tight focus-visible:outline-white"
          >
            {SITE.email}
          </a>
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-1">
          {[...SITE.social, { label: "Resume", href: SITE.resumeUrl }, { label: SITE.phone, href: `tel:${SITE.phone}` }].map(
            (l) => (
              <li key={l.label}>
                <a href={l.href} className="link inline-block py-2 focus-visible:outline-white">
                  {l.label}
                </a>
              </li>
            ),
          )}
        </ul>
        <p className="mt-12 text-[0.9375rem] text-white/80">
          © {new Date().getFullYear()} {SITE.name}, {SITE.location}
        </p>
      </div>
    </footer>
  );
}
