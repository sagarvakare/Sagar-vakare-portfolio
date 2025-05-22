"use client";

import { BentoGrid, BentoGridItem } from "@/components/ui/BentoGrid";
import { WobbleCard } from "@/components/ui/WobbleCard";
import { gridItems } from "@/lib";

const Grid = () => {
  return (
    <section id="about">
      <BentoGrid>
        {gridItems.map(
          ({
            id,
            className,
            title,
            titleClassName,
            img,
            imgClassName,
            spareImg,
            description,
          }) => {
            return (
              <WobbleCard key={id} containerClassName={className}>
                <BentoGridItem
                  id={id}
                  className="p-4"
                  title={title}
                  titleClassName={titleClassName}
                  description={description}
                  img={img}
                  imgClassName={imgClassName}
                  spareImg={spareImg}
                />
              </WobbleCard>
            );
          }
        )}
      </BentoGrid>
    </section>
  );
};

export default Grid;
