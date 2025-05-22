"use client";

import { CopyIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import { useEffect, useState } from "react";
import Lottie from "react-lottie";
import { toast } from "sonner";

import GridGlobe from "@/components/ui/GridGlobe";
import MagicButton from "@/components/ui/MagicButton";
import { cn } from "@/lib";
import animationData from "@/lib/utils/confetti.json";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  id,
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  id?: number;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  const leftLists = ["MEAN Stack", "MERN Stack", "Next.js", "Nest.js"];
  const rightLists = ["REST API", "Spring", "Microservice"];

  const [isClient, setIsClient] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lottieAnimationClass, setLottieAnimationClass] = useState("");

  useEffect(() => {
    // This ensures that the code runs only on the client side
    setIsClient(true);
  }, []);

  // Now, you can safely reference the `document` or `window` objects inside the `if (isClient)` block
  if (!isClient) return null; // or a loading spinner, depending on your use case

  const defaultOptions = {
    loop: copied,
    autoplay: copied,
    animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid meet",
      progressiveLoad: true,
      hideOnTransparent: true,
      clearCanvas: false,
      viewBoxOnly: true,
      className: "animate-smooth",
    },
  };

  const handleCopy = () => {
    const text = "vakaresagar@gmail.com";
    navigator.clipboard.writeText(text);
    setCopied(true);

    if (copied) {
      toast.success("Email copied!");

      setLottieAnimationClass("animate-smooth");

      setTimeout(() => {
        setCopied(false);
        setLottieAnimationClass("");
      }, 3000);
    }
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden row-span-1 rounded-3xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none justify-between flex flex-col space-y-4 border border-white/[0.1]",
        className
      )}
      style={{
        background: "rgb(4,7,29)",
        backgroundImage:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      {/* image */}
      <div className={`${id === 6 ? "flex justify-center" : ""} h-full`}>
        <div className="w-full h-full absolute">
          {img && (
            <Image
              src={img}
              alt={`Image for ${title}`} // Use a descriptive alt text
              fill
              className={cn(imgClassName, "object-cover object-center ")}
              priority
            />
          )}
        </div>

        {/* spare extra image */}
        <div
          className={`absolute right-0 -bottom-5 ${
            id === 5 ? "w-full opacity-80" : ""
          }`}
        >
          {spareImg && (
            <Image
              src={spareImg}
              alt={`Spare image for ${title}`} // Use a descriptive alt text
              className="object-cover object-center w-full h-full"
              fill
              priority
            />
          )}
        </div>

        {/* background gradient animation */}
        {id === 6 && (
          <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
        )}

        {/* animated title */}
        <div
          className={cn(
            titleClassName,
            "group-hover/bento:translate-x-2 transition-all duration-300 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10"
          )}
        >
          {/* animated description */}
          <div className="font-sans font-extralight dark:text-white text-[#C1C2D3] text-sm md:text-xs lg:text-base z-10">
            {description}
          </div>

          {/* animated title */}
          <h2 className="font-sans text-lg lg:text-3xl max-w-96 font-bold z-10 dark:text-white text-neutral-400">
            {title}
          </h2>

          {/* animated globe */}
          {id === 2 && <GridGlobe />}

          {/* tech stack */}
          {id === 3 && (
            <div className="flex gap-1 lg:gap-5 w-fit absolute -right-3 lg:-right-2">
              <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
                {leftLists.map((item, i) => (
                  <span
                    key={i}
                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 lg:opacity-100 rounded-lg text-center dark:text-white-100 bg-[#10132E]"
                  >
                    {item}
                  </span>
                ))}
                <span className="lg:py-4 lg:px-3 py-4 px-3 rounded-lg text-center bg-[#10132E]"></span>
              </div>
              <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
                <span className="lg:py-4 lg:px-3 py-4 px-3 rounded-lg text-center bg-[#10132E]"></span>
                {rightLists.map((item, i) => (
                  <span
                    key={i}
                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 lg:opacity-100 rounded-lg text-center dark:text-white-100 bg-[#10132E]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {id === 6 && (
            <div className="mt-5 relative">
              <div
                className={`absolute -bottom-5 right-0 animate-smooth ${
                  copied ? "block" : "block"
                }`}
              >
                <Lottie options={defaultOptions} height={500} width={500} />
              </div>

              {/* copy btn */}

              <MagicButton
                title={copied ? "Email is copied!" : "Copy Email"}
                icon={<CopyIcon />}
                position="left"
                handleClick={handleCopy}
                otherClasses=""
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
