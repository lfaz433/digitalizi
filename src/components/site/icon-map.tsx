import {
  Palette,
  Camera,
  Code2,
  Megaphone,
  Sparkles,
  TrendingUp,
  Globe,
  Rocket,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export const ICON_MAP: Record<string, LucideIcon> = {
  palette: Palette,
  camera: Camera,
  code2: Code2,
  megaphone: Megaphone,
  sparkles: Sparkles,
  "trending-up": TrendingUp,
  globe: Globe,
  rocket: Rocket,
  target: Target,
  users: Users,
};

export const ICON_OPTIONS = Object.keys(ICON_MAP) as (keyof typeof ICON_MAP)[];

export function getIcon(key: string): LucideIcon {
  return ICON_MAP[key] ?? Sparkles;
}
