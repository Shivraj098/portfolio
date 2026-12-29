import Image from "next/image";

export function Screenshot({ name, alt }: { name: string; alt: string }) {
  return (
    <Image
      src={`/screenshots/${name}.png`}
      alt={alt}
      width={1440}
      height={900}
      sizes="(min-width: 1024px) 45rem, 100vw"
      className="h-auto w-full rounded-md border border-line"
    />
  );
}
