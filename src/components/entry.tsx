import Link from "next/link";
import type { ReactNode } from "react";

/**
 * One line of the site's index: when, what, and what to know about it.
 * Projects, jobs, patents, education and posts all use it.
 */
export function Entry({
  when,
  title,
  subtitle,
  href,
  as: Heading = "h3",
  children,
}: {
  when?: string;
  title: string;
  subtitle?: string;
  href?: string;
  /** Use h2 where the list sits directly under the page title. */
  as?: "h2" | "h3";
  children?: ReactNode;
}) {
  return (
    <li className="entry">
      <p className="meta">{when}</p>
      <div>
        <Heading className="title-3">
          {href ? (
            <Link href={href} className="link text-primary">
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
        {subtitle && <p className="meta mt-0.5">{subtitle}</p>}
      </div>
      <div className="max-w-[38rem] space-y-2">{children}</div>
    </li>
  );
}

export function EntrySection({
  title,
  id,
  intro,
  more,
  children,
}: {
  title: string;
  id?: string;
  intro?: string;
  more?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section id={id} className="wrap mt-20 sm:mt-28">
      <div className="mb-5 flex items-baseline justify-between gap-6">
        <h2 className="title-2">{title}</h2>
        {more && (
          <Link href={more.href} className="link shrink-0 text-primary">
            {more.label}
          </Link>
        )}
      </div>
      {intro && <p className="-mt-3 mb-6 max-w-[38rem] text-muted-foreground">{intro}</p>}
      <ul className="border-b">{children}</ul>
    </section>
  );
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="wrap pt-14 pb-12 sm:pt-20 sm:pb-16">
      <h1 className="title-1">{title}</h1>
      {children && <p className="mt-5 max-w-[38rem] text-xl leading-normal text-muted-foreground">{children}</p>}
    </header>
  );
}
