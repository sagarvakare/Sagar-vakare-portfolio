"use client";

import { StickyScroll } from "@/components/ui/StickyScrollReveal";

const Education = () => {
  const content = [

    {
      title: "Bachelor of Engineering",
      description:
        "Computer Science and  Engineering with an aggregate of 7.17 out of 10.0 CGPA",
      content: (
        <div className="h-full w-full  flex items-center justify-center text-white"></div>
      ),
    },
    {
      title: "Intermediate",
      description:
        "Diamond PU College , Basavakalyan",
      content: (
        <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] flex items-center justify-center text-white"></div>
      ),
    },
    {
      title: "High School",
      description:
        "Morarji Desai Residential School, Betbalkunda",
      content: (
        <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] flex items-center justify-center text-white"></div>
      ),
    },
  ];

  return (
    <div className="p-10">
      <h1 className="heading mb-10">
        My <span className="text-[#cbacf9] italic">Education</span>
      </h1>
      <StickyScroll content={content} />
    </div>
  );
};

export default Education;
