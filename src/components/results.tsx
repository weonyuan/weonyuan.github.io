import { RESULTS } from "@/data/site";

/** Time saved, drawn as before and after bars to scale; other results as text. */
export function Results() {
  const timed = RESULTS.filter((r) => r.bars);
  const other = RESULTS.filter((r) => !r.bars);

  return (
    <section id="results" className="wrap mt-16 sm:mt-24">
      <h2 className="title-2">Results at IBM</h2>
      <ul className="mt-6 border-b">
        {timed.map(({ change, detail, bars }) => (
          <li key={change} className="border-t py-7">
            <div className="grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1.5 tabular-nums sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-8">
              <span className="text-muted-foreground sm:text-xl">{bars!.before}</span>
              <span className="h-7 bg-muted-foreground/35 sm:h-9" />
              <span className="font-bold text-primary sm:text-xl">{bars!.after}</span>
              <span
                className="bar-after h-7 min-w-[3px] bg-primary sm:h-9"
                style={{ width: `${bars!.remaining * 100}%` }}
              />
            </div>
            <p className="mt-4 max-w-[42rem] sm:ml-[11rem]">{detail}</p>
          </li>
        ))}
      </ul>
      <p className="meta mt-3 sm:ml-[11rem]">
        Each pair is drawn to scale. The one-week starting point is approximate, and five minutes is
        widened to a sliver so you can see it.
      </p>
      <ul className="mt-10 grid gap-x-8 gap-y-8 sm:ml-[11rem] sm:grid-cols-2">
        {other.map((r) => (
          <li key={r.change} className="max-w-[24rem]">
            <h3 className="title-3">{r.change}</h3>
            <p className="mt-1">{r.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
