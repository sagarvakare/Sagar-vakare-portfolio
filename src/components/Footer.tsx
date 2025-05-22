"use client";

import { HeartFilledIcon } from "@radix-ui/react-icons";
import { IconMailBolt } from "@tabler/icons-react";
import Image from "next/image";

import { LinkPreview } from "@/components/ui/LinkPreview";
import { footerLinks } from "@/lib";

const Footer = () => {
  return (
    <footer className="relative w-full pt-20 pb-10 mb-[100px] md:mb-[50px] flex flex-col items-center mt-auto">
      {/* Background Grid */}
      <div className="absolute left-0 -bottom-72 min-h-96 w-full opacity-50">
        <Image
          src="/footer-grid.svg"
          alt="footer-grid"
          layout="fill"
          objectFit="cover"
          quality={100}
          priority
        />
      </div>

      {/* Title & CTA Button */}
      <div className="flex flex-col items-center cursor-pointer">
        <h1 className="heading lg:max-w-[45vw]">Let&apos;s Connect</h1>
        <p className="text-[#cbacf9]">Reach out to me and discuss!</p>
        <button
          className="mt-10 px-8 py-2 bg-[#0070f3] text-white rounded-md font-light transition duration-200 ease-linear shadow-md hover:bg-blue-600 hover:shadow-lg flex items-center gap-2"
          onClick={() =>
            (window.location.href = "mailto:vakaresagar@gmail.com")
          }
        >
          Connect now <IconMailBolt stroke={1.75} />
        </button>
      </div>

      {/* 🔥 Social Link Cards */}
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-6 max-w-3xl mx-auto">
        {footerLinks.map((link) => (
          <LinkPreview
            key={link.id}
            url={link.href}
            quality={100}
            isStatic={false}
          >
            <div className="relative flex flex-col items-center p-4 bg-[#1e1e1e] rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <Image
                src={link.icon}
                alt={link.title}
                width={40}
                height={40}
                className="mb-2"
                priority
              />
              <span className="text-white text-sm font-semibold">
                {link.title}
              </span>
              {/* Glowing Effect */}
              <div className="absolute inset-0 bg-white opacity-5 rounded-2xl blur-xl transition-opacity duration-300 hover:opacity-10"></div>
            </div>
          </LinkPreview>
        ))}
      </div>

      {/* 🏆 Centered Footer Text (Placed Just Below the Cards) */}
      <div className="mt-10 pb-5 text-center w-full">
        <p className="text-yellow-200 text-sm md:text-base font-light flex items-center justify-center gap-2">
          &copy; 2025 | Made with{" "}
          <HeartFilledIcon className="w-4 h-4 text-red-500" />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
