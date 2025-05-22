"use client";

import { GlowingEffect } from "@/components/ui/GlowingEffect";
import { LinkPreview } from "@/components/ui/LinkPreview";

export interface GlowingCardItem {
  id: string | number;
  title: string;
  description: string;
  // Optionally include an image URL if needed:
  img?: string;
  // You can add other properties such as link if needed
  link?: string;
}

interface GlowingCardsProps {
  items: GlowingCardItem[];
}

export const GlowingCards = ({ items }: GlowingCardsProps) => {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id} className="min-h-[14rem] list-none">
          <LinkPreview url={item.link || "#"} quality={100} isStatic={false}>
            <div className="relative h-full rounded-3xl border p-4 md:p-6">
              {/* GlowingEffect renders the glowing background */}
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative p-6">
                <h3 className="pt-0.5 text-xl md:text-2xl font-semibold text-black dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-neutral-400">
                  {item.description}
                </p>
              </div>
            </div>
          </LinkPreview>
        </li>
      ))}
    </ul>
  );
};
