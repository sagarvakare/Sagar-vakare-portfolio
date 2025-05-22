"use client";

import { AnimatedTestimonials } from "@/components/ui/AnimatedTestimonial";
import { GlowingCards } from "@/components/ui/GlowingCards";
import { LampDemo } from "@/components/ui/LampEffect";
import { companies, testimonials } from "@/lib";

const Client = () => {
  const companyItems = companies.map((company) => ({
    id: company.id,
    title: company.name,
    description: company.description,
    link: company.link,
  }));

  return (
    <div className="" id="testimonials">
      {/* Animated lamp */}
      <LampDemo />
      <div className="flex flex-col items-center max-lg:mt-10">
        {/* Animated Testimonial */}
        {/* <AnimatedTestimonials testimonials={testimonials} /> */}

        {/* Companies list using HoverEffect */}
        <div className="mt-10 w-full">
          <GlowingCards items={companyItems} />
        </div>
      </div>
    </div>
  );
};

export default Client;
