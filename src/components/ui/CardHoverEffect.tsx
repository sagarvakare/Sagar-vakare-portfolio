"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib";

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string;
    description: string;
    link: string;
    img: string;
  }[];
  className?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-10 gap-6",
        className
      )}
    >
      {items.map((item, idx) => (
        <Link
          href={item.link}
          key={item.link}
          className="relative group block p-2 h-full w-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
          rel="preload"
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-neutral-200 dark:bg-slate-800/[0.8] block rounded-3xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.15 } }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>

          <Card
            className="hover:text-pretty"
            img={item.img}
            hovered={hoveredIndex === idx}
          >
            <CardTitle>{item.title}</CardTitle>
            <CardDescription hovered={hoveredIndex === idx}>
              {item.description}
            </CardDescription>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
  img,
  hovered,
}: {
  className?: string;
  children: React.ReactNode;
  img: string;
  hovered: boolean;
}) => {
  return (
    <div
      className={cn(
        "relative rounded-2xl h-full w-full overflow-hidden bg-black border border-transparent dark:border-white/[0.2] group-hover:border-slate-700",
        className
      )}
    >
      {/* Background image with blur effect */}
      <motion.div
        className="absolute inset-0 z-10 bg-cover bg-center transition-all duration-300"
        style={{
          backgroundImage: `url(${img})`,
          filter: hovered ? "blur(0px)" : "blur(10px)",
          transform: hovered ? "scale(1)" : "scale(1.05)",
        }}
      >
        <Image
          src={img}
          alt="Card image"
          layout="fill"
          objectFit="cover"
          priority
          quality={100}
          className="rounded-2xl"
        />
        {/* Add a dark overlay to improve text readability */}
        <motion.div
          className="absolute inset-0 bg-black"
          style={{
            backgroundColor: hovered
              ? "rgba(0, 0, 0, 0.5)"
              : "rgba(0, 0, 0, 0.2)",
            transition: "background-color 0.3s ease",
          }}
        />
      </motion.div>

      {/* Foreground content */}
      <div className="relative z-20 p-4">{children}</div>
    </div>
  );
};

export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4
      className={cn(
        "text-zinc-100 font-bold tracking-wide mt-4 transition-colors duration-300",
        className
      )}
    >
      {children}
    </h4>
  );
};

export const CardDescription = ({
  className,
  children,
  hovered,
}: {
  className?: string;
  children: React.ReactNode;
  hovered: boolean;
}) => {
  return (
    <motion.p
      className={cn(
        "mt-8 tracking-wide leading-relaxed text-sm transition-all duration-300",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: hovered ? 1 : 0.5,
        y: hovered ? 0 : 20,
        color: hovered ? "#FFFFFF" : "#A1A1A1",
      }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.p>
  );
};
