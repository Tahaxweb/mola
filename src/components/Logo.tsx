import Image from "next/image";

export function Logo({ tone = "koyu", height = 40, tagline = false }: { tone?: "koyu" | "krem" | "turuncu"; height?: number; tagline?: boolean }) {
  const name = tagline ? "logo-tam" : "logo-kelime";
  const ratio = tagline ? 1.58 : 2.9;
  return (
    <Image src={`/img/${name}-${tone}.png`} alt="MOLA Specialty Coffee" width={Math.round(height * ratio)} height={height} priority style={{ height, width: "auto" }} />
  );
}
