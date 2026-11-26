import { Globe2, Megaphone, Mic2, Radio } from "lucide-react";
import type { ServiceIcon as IconKey } from "@/data/services";

const ICONS = { radio: Radio, mic: Mic2, megaphone: Megaphone, globe: Globe2 } as const;

export function ServiceIcon({ name, className }: { name: IconKey; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden />;
}
