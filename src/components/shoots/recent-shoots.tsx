import { ButtonLink } from "@/components/ui/button";
import { getPublishedShoots } from "@/lib/shoots";
import { ShootGrid } from "./shoot-card";

/** Homepage strip of the latest real shoots. Renders nothing until the first shoot is published. */
export async function RecentShoots() {
  const shoots = (await getPublishedShoots()).slice(0, 6);
  if (shoots.length === 0) return null;

  return (
    <section id="our-work" aria-labelledby="our-work-heading" className="bg-mist-50 py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="our-work-heading" className="max-w-2xl text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            Spaces we&apos;ve shot.
          </h2>
          <ButtonLink href="/work" variant="outline" className="self-start lg:self-auto">
            See all shoots
          </ButtonLink>
        </div>
        <div className="mt-12">
          <ShootGrid shoots={shoots} />
        </div>
      </div>
    </section>
  );
}
