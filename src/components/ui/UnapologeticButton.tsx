"use client";

import { useEffect, useState } from "react";

const UnapologeticButton = ({
  btnText,
  isActive,
  className,
}: {
  btnText: string;
  isActive?: boolean;
  className?: string;
}) => {
  const [projectsSection, setProjectsSection] = useState<HTMLElement | null>(
    null
  );

  const handleClick = () => {
    if (isActive) {
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    setProjectsSection(document.getElementById("projects"));
  }, []);

  return (
    <button
      className={`px-8 py-2 border-[3px] border-white bg-transparent text-black dark:border-white relative group transition duration-500 hover:text-white font-medium${className}`}
      onClick={handleClick}
    >
      <div className="absolute -bottom-2 -right-2 bg-yellow-300 h-full w-full -z-10 group-hover:bottom-0 group-hover:right-0 transition-all duration-200" />
      <span className="relative text-lg font-medium">{btnText}</span>
    </button>
  );
};

export default UnapologeticButton;
