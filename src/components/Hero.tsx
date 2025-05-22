"use client";

import { toast } from "sonner";

import { ColourfulText } from "@/components/ui/ColourfulText";
import { LinkPreview } from "@/components/ui/LinkPreview";
import { Spotlight } from "@/components/ui/Spotlight";
import UnapologeticButton from "@/components/ui/UnapologeticButton";

const Hero = () => {
  const handleClick = () => {
    toast.success("View resume in new tab");
    open(`${process.env.NEXT_PUBLIC_RESUME_LINK}`, "_blank");
  };

  return (
    <>
      {/* hero content */}
      <div className="pb-20 pt-36 relative z-10" id="home">
        {/* spotlight */}
        <Spotlight />

        {/* hero text */}
        <div className="flex justify-center relative my-20 z-10">
          <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
            {/* colorful text effect */}
            <h2 className="text-2xl md:text-5xl lg:text-7xl font-bold text-center text-white relative z-2">
              {" "}
              Hi, I&apos;m <ColourfulText text="Sagar" />
            </h2>

            {/* short intro */}
            <div className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl font-bold">
              Seasoned Full Stack Developer {" "}
              {/* <ColourfulText text="MERN Stack" /> &{" "}
              <ColourfulText text="MEAN Stack" /> &{" "} */}
              <ColourfulText text="Spring Framework" />. Lifelong learner and
              always eager for new challenges and projects. I have also worked
              on{" "}
              <LinkPreview
                url="https://github.com/sagarvakare/Hospital-Management-System"
                isStatic={false}
                quality={100}
                className="cursor-pointer hover:underline"
              >
                {" "}
                <ColourfulText text="Hospital Management System" />
              </LinkPreview>
              , an <ColourfulText text="open source" /> component based{" "}
              <ColourfulText text="library" />  Worked on developing complex <ColourfulText text="RESTful API" />{" "}
              along with  on <ColourfulText text="JPA" /> &{" "}
              <ColourfulText text="Postman" /> making it one of my key
              strengths.
            </div>

            {/* unapologetic btn */}
            <UnapologeticButton
              isActive={true}
              btnText="Explore my works"
              className="font-bold text-white hover:text-violet-950"
            />

            {/* Download resume/cv */}
            <LinkPreview
              url="https://drive.google.com/file/d/1WTC5wtgWcWyNaSBiWcXi_gfDC09CZ94c/view?usp=sharing"
              quality={100}
              isStatic={false}
            >
              <button
                type="button"
                onClick={handleClick}
                className="shadow-[0_4px_14px_0_rgb(0,118,255,39%)] hover:shadow-[0_6px_20px_rgba(0,118,255,23%)] hover:bg-[rgba(0,118,255,0.9)] px-8 py-2 bg-[#0070f3] rounded-md text-white font-light transition duration-200 ease-linear mt-10 cursor-pointer"
              >
                View Resume
              </button>
            </LinkPreview>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
