import { Bandage, Cross, Droplet, HeartPulse, Leaf, Sparkles, Stethoscope, Thermometer, Wind, Pill, type LucideIcon } from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  stethoscope: Stethoscope, bandage: Bandage, wind: Wind, droplet: Droplet, "heart-pulse": HeartPulse,
  leaf: Leaf, sparkles: Sparkles, cross: Cross, thermometer: Thermometer,
};
export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = MAP[name] ?? Pill;
  return <Icon className={className} aria-hidden />;
}
export const ICON_NAMES = Object.keys(MAP);
