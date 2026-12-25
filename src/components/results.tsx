import { RESULTS } from "@/data/site";

export function Results() {
  return (
    <section id="results" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-semibold sm:text-3xl">Results at IBM</h2>
      <dl className="mt-6 divide-y border-y">
        {RESULTS.map((r) => (
          <div key={r.change} className="grid gap-1 py-4 md:grid-cols-3 md:gap-8">
            <dt className="text-lg font-semibold">{r.change}</dt>
            <dd className="max-w-2xl text-base text-muted-foreground md:col-span-2">{r.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
