"use client";

import { useEffect, useState } from "react";

import { BackgroundGradient } from "@/components/ui/BackgroundGradient";
import { Carousel } from "@/components/ui/Carousel";
import { projects } from "@/lib";

const RecentProjects = () => {
  const [carouselSlides, setCarouselSlides] = useState<
    { title: string; button?: string; href?: string }[]
  >([]);

  useEffect(() => {
    if (projects.length > 0) {
      const slidesData = projects.map(({ title, link }) => ({
        title,
        button: "View Project",
        href: link,
      }));
      setCarouselSlides(slidesData);
    }
  }, []);

  return (
    <div
      className="py-20 px-4 sm:px-6 lg:px-8 cursor-pointer font-semibold"
      id="projects"
    >
      <h1 className="heading">
        My <span className="text-[#cbacf9] italic">Recent Projects</span>
      </h1>

      <div className="mt-10">
        <BackgroundGradient>
          {/* Carousel remains the same */}
          <Carousel slides={carouselSlides} />
        </BackgroundGradient>
      </div>
    </div>
  );
};

export default RecentProjects;
