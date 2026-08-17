export default function AmbientBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden
      suppressHydrationWarning
    >
      <div
        className="absolute left-[8%] top-[5%] h-[700px] w-[700px] rounded-full bg-orange/20 blur-[100px]"
        style={{ animation: "orb-drift-a 26s ease-in-out infinite" }}
        suppressHydrationWarning
      />
      <div
        className="absolute right-[5%] top-[45%] h-[700px] w-[700px] rounded-full bg-orange/15 blur-[100px]"
        style={{ animation: "orb-drift-b 32s ease-in-out infinite" }}
        suppressHydrationWarning
      />
      <div
        className="absolute bottom-[5%] left-[30%] h-[640px] w-[640px] rounded-full bg-black/30 blur-[100px]"
        style={{ animation: "orb-drift-c 22s ease-in-out infinite" }}
        suppressHydrationWarning
      />
    </div>
  );
}
