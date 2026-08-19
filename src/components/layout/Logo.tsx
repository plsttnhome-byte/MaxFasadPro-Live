import Image from "next/image";

export default function Logo({ priority = false, stacked = false }: { priority?: boolean; stacked?: boolean }) {
  return (
    <span className={`flex items-center ${stacked ? "flex-col gap-2" : "gap-3"}`}>
      <Image
        src="/brand/mfp-icon-light.png"
        alt="MaxFasadPro"
        width={651}
        height={383}
        className="h-7 w-auto object-contain sm:h-10"
        priority={priority}
      />
      <span className="flex items-center text-base font-bold leading-none tracking-wide text-paper sm:text-lg">
        Max<span className="text-orange">Fasad</span>Pro
      </span>
    </span>
  );
}
