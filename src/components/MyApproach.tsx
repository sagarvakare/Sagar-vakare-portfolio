"use client";

import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { Icon } from "@/components/ui/EvervaultCard";

const MyApproach = () => {
  return (
    <div className="max-w-screen-lg mx-auto p-4">
      <h1 className="heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center mb-8">
        My{" "}
        <span className="text-[#cbacf9] italic font-extrabold">Approach</span>
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="relative border border-black/[0.2] dark:border-white/[0.2] p-4 sm:p-6 lg:p-8">
          <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />
          <CardSpotlight className="h-full sm:h-80 text-yellow-400 hover:text-white transition-all duration-500 items-center text-center justify-center flex text-3xl font-black font-sans">
            Collaborate
          </CardSpotlight>
        </div>

        {/* Card 2 */}
        <div className="relative border border-black/[0.2] dark:border-white/[0.2] p-4 sm:p-6 lg:p-8">
          <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />
          <CardSpotlight className="h-full sm:h-80 text-yellow-400 hover:text-white transition-all duration-500 items-center text-center justify-center flex text-3xl font-black font-sans">
            Brainstorm
          </CardSpotlight>
        </div>

        {/* Card 3 */}
        <div className="relative border border-black/[0.2] dark:border-white/[0.2] p-4 sm:p-6 lg:p-8">
          <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />
          <CardSpotlight className="h-full sm:h-80 text-yellow-400 hover:text-white transition-all duration-500 items-center text-center justify-center flex text-3xl font-black font-sans">
            Develop
          </CardSpotlight>
        </div>
      </div>
    </div>
  );
};

export default MyApproach;
