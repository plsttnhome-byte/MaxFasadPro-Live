import Calculator from "./Calculator";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full opacity-[0.12] blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--color-accent), transparent 70%)" }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 md:px-8 md:pb-20 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pt-20">
        <div>
          <h1 className="max-w-[16ch] text-4xl font-bold leading-[1.08] tracking-tight text-text sm:text-5xl lg:text-[3.25rem]">
            Скільки коштує ваш новий фасад?
          </h1>
          <p className="mt-4 max-w-[42ch] text-base text-text-muted sm:text-lg">
            Розрахуйте ціну утеплення за 30 секунд, обравши матеріал, товщину та
            площу будинку.
          </p>
        </div>

        <Calculator />
      </div>
    </section>
  );
}
