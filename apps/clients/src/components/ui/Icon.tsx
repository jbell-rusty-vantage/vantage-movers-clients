import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Info,
  X,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";
import type { IconName } from "@/types";

const ICONS: Record<IconName, ComponentType<LucideProps>> = {
  arrowRight: ArrowRight,
  check: Check,
  chevronRight: ChevronRight,
  clock: Clock,
  info: Info,
  close: X,
};

interface IconProps extends LucideProps {
  name: IconName;
}

export function Icon({ name, ...props }: IconProps) {
  const Cmp = ICONS[name];
  return <Cmp aria-hidden focusable={false} {...props} />;
}
