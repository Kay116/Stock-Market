import { SiApple, SiGoogle, SiSpotify } from "react-icons/si";
import type { IconType } from "react-icons";

function MicrosoftLogo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
      <rect x="12" y="1" width="10" height="10" fill="#7FBA00" />
      <rect x="1" y="12" width="10" height="10" fill="#00A4EF" />
      <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
    </svg>
  );
}

const CONFIG: Record<
  "apple" | "google" | "spotify" | "microsoft",
  { icon: IconType | typeof MicrosoftLogo; bg: string; fg: string }
> = {
  apple: { icon: SiApple, bg: "bg-black", fg: "text-white" },
  google: { icon: SiGoogle, bg: "bg-white", fg: "text-[#4285F4]" },
  spotify: { icon: SiSpotify, bg: "bg-[#1ED760]", fg: "text-black" },
  microsoft: { icon: MicrosoftLogo, bg: "bg-white", fg: "text-white" },
};

export function BrandIcon({ icon, size = 40 }: { icon: keyof typeof CONFIG; size?: number }) {
  const { icon: Icon, bg, fg } = CONFIG[icon];
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full ring-1 ring-black/5 ${bg} ${fg}`}
      style={{ width: size, height: size }}
    >
      <Icon size={size * 0.5} />
    </span>
  );
}
