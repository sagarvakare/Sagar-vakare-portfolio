"use client";

import { cn, workExperience } from "@/lib";

export function BackgroundOverlayCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 p-6">
      {workExperience.map((experience, index) => (
        <div key={index} className="w-full">
          <div
            className={cn(
              "group cursor-pointer overflow-hidden relative card h-96 rounded-md shadow-xl flex flex-col justify-end p-4 border border-transparent dark:border-neutral-800",
              "bg-cover bg-center",
              "hover:after:content-[''] hover:after:absolute hover:after:inset-0 hover:after:bg-black hover:after:opacity-50",
              "transition-all duration-500",
              "bg-[url(https://images.unsplash.com/photo-1526925539332-aa3b66e35444?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGRldnxlbnwwfDF8MHx8fDI%3D)]",
              "before:bg-[url(https://images.unsplash.com/flagged/photo-1560177776-295b9cd779de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGRldnxlbnwwfDF8MHx8fDI%3D)] before:fixed before:inset-0 before:opacity-0 before:z-[-1]",
              "hover:bg-[url(https://images.unsplash.com/flagged/photo-1560177776-295b9cd779de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGRldnxlbnwwfDF8MHx8fDI%3D)]",
              "hover:after:content-[''] hover:after:absolute hover:after:inset-0 hover:after:bg-black hover:after:opacity-50",
              "transition-all duration-500"
            )}
          >
            <div className="relative z-50 bg-black bg-opacity-60 p-4 rounded-lg">
              <h1 className="font-bold text-lg text-gray-50">
                {experience.title}
              </h1>
              <p className="text-sm text-gray-200 mt-2">{experience.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
