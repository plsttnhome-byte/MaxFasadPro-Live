const ROWS = [
  { thickness: "1 мм", amount: "2 – 2.5 кг/м²" },
  { thickness: "1.5 мм", amount: "2.5 – 3 кг/м²" },
  { thickness: "2 мм", amount: "3 – 3.5 кг/м²" },
];

export default function ShopCoverage() {
  return (
    <section id="coverage" className="bg-ink-elevated/40 pt-[88px] pb-16 sm:pb-20 lg:pb-24 lg:pt-[80px]">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <h2 className="text-2xl font-extrabold uppercase tracking-tight text-paper sm:text-3xl">
          Розрахунок <span className="text-orange">витрат</span>
        </h2>
        <p className="mt-2 text-sm leading-[1.5] text-paper-muted">
          Орієнтовна витрата штукатурки BARANEK залежно від товщини нанесення.
        </p>

        <div className="mt-6 overflow-hidden rounded-sm border border-paper/15">
          {ROWS.map((row) => (
            <div
              key={row.thickness}
              className="flex items-center justify-between border-b border-paper/15 bg-ink-elevated px-5 py-3.5 last:border-b-0"
            >
              <span className="text-sm font-semibold uppercase tracking-wide text-paper-muted">
                {row.thickness}
              </span>
              <span className="font-mono text-base font-bold text-paper">{row.amount}</span>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs leading-[1.5] text-paper-muted">
          Точна витрата залежить від фракції наповнювача, товщини нанесення та досвіду майстра.
        </p>

        <a
          href="#contact"
          className="mt-6 inline-flex items-center justify-center border-2 border-orange px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-orange transition-colors duration-300 ease-out hover:bg-orange hover:text-ink"
        >
          Розрахувати кількість
        </a>
      </div>
    </section>
  );
}
