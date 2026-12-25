import { PATENTS } from "@/data/site";

export function Patents() {
  return (
    <section id="patents" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-semibold sm:text-3xl">Patents</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Two US patents from my time at IBM, which owns them. I&apos;m one of three inventors on each.
      </p>
      <ul className="mt-6 divide-y border-y">
        {PATENTS.map((p) => (
          <li key={p.number} className="grid gap-1 py-4 md:grid-cols-3 md:gap-8">
            <div className="text-sm text-muted-foreground">
              <p>{p.number}</p>
              <p>Granted {p.granted}</p>
            </div>
            <div className="max-w-2xl md:col-span-2">
              <h3 className="text-lg font-semibold">
                <a href={p.href} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                  {p.title}
                </a>
              </h3>
              <p className="mt-1 text-base text-muted-foreground">{p.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
