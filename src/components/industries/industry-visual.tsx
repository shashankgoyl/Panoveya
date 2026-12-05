import Image from "next/image";
import {
  BedDouble,
  Building2,
  Coffee,
  Dumbbell,
  GraduationCap,
  Hotel,
  Laptop,
  PartyPopper,
  Scissors,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import type { Industry, IndustryIconName } from "@/content/industries";
import { cn } from "@/lib/utils";

const icons: Record<IndustryIconName, LucideIcon> = {
  hotel: Hotel,
  cafe: Coffee,
  venue: PartyPopper,
  property: Building2,
  retail: ShoppingBag,
  education: GraduationCap,
  gym: Dumbbell,
  hostel: BedDouble,
  salon: Scissors,
  coworking: Laptop,
};

export function IndustryIcon({ name, className }: { name: IndustryIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden className={className} />;
}

/**
 * Fills its (relatively positioned) parent with the industry's photo, or —
 * for industries without a licensed photo yet — a branded icon panel.
 */
export function IndustryVisual({
  industry,
  sizes,
  priority,
  label,
  imageClassName,
}: {
  industry: Industry;
  sizes: string;
  priority?: boolean;
  /** Small caption badge shown on photos (e.g. "Illustrative image"). */
  label?: string;
  imageClassName?: string;
}) {
  if (industry.image) {
    return (
      <>
        <Image
          src={industry.image}
          alt={industry.imageAlt ?? ""}
          fill
          priority={priority}
          sizes={sizes}
          placeholder="blur"
          className={cn("object-cover", imageClassName)}
        />
        {label && (
          <span className="absolute bottom-3 left-3 rounded-full bg-midnight-950/70 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15 backdrop-blur">
            {label}
          </span>
        )}
      </>
    );
  }

  return (
    <div
      aria-hidden
      className="absolute inset-0 flex items-center justify-center bg-midnight-900 bg-orbit-grid"
    >
      <div className="absolute size-40 rounded-full border-2 border-dashed border-mint-400/30" />
      <div className="relative flex size-20 items-center justify-center rounded-2xl bg-mint-400/15 ring-1 ring-mint-400/40">
        <IndustryIcon name={industry.icon} className="size-10 text-mint-300" />
      </div>
    </div>
  );
}
