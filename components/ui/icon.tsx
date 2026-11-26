/**
 * Maps the icon names stored in `data/portfolio.ts` to lucide components.
 *
 * Keeping the mapping here means the content file stays plain serialisable
 * data, and swapping an icon never touches the copy.
 */
import {
  Briefcase,
  CheckCircle2,
  Database,
  Globe,
  Hammer,
  Layers,
  Map,
  Monitor,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { IconName } from "@/data/portfolio";

const ICONS = {
  layers: Layers,
  briefcase: Briefcase,
  globe: Globe,
  users: Users,
  monitor: Monitor,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  search: Search,
  map: Map,
  hammer: Hammer,
  check: CheckCircle2,
  rocket: Rocket,
} as const satisfies Record<IconName, unknown>;

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Component = ICONS[name];
  return <Component className={className} aria-hidden="true" focusable="false" />;
}
