import Calculator from "./Calculator";

export default function CalculatorSection() {
  return (
    <section id="calculator" className="bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <h2 className="text-center text-4xl font-extrabold uppercase leading-[1.05] tracking-tight md:text-5xl">
          Розрахунок ціни
        </h2>
        <p className="mt-3 text-center text-paper-muted">
          Оберіть матеріал, товщину та площу, вартість порахується миттєво.
        </p>

        <div className="mt-10">
          <Calculator />
        </div>
      </div>
    </section>
  );
}
