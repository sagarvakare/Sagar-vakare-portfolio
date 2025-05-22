"use client";

import dynamic from "next/dynamic";
import NextTopLoader from "nextjs-toploader";
import { Suspense, useEffect, useState } from "react";

import { FloatingNavbar } from "@/components/ui/FloatingNavbar";
import { Icons } from "@/lib";

// Hero
const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });

// Grid
const Grid = dynamic(() => import("@/components/Grid"), { ssr: false });

// Education
const Education = dynamic(() => import("@/components/Education"), {
  ssr: false,
});

// RecentProjects
const RecentProjects = dynamic(() => import("@/components/RecentProjects"), {
  ssr: false,
});

// Client
const Client = dynamic(() => import("@/components/Client"), { ssr: false });

// Journey
const Journey = dynamic(() => import("@/components/Journey"), { ssr: false });

// Experience
const Experience = dynamic(() => import("@/components/Experience"), {
  ssr: false,
});

// MyApproach
const MyApproach = dynamic(() => import("@/components/MyApproach"), {
  ssr: false,
});

// Footer
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

const navItems = [
  { name: "Home", link: "#home", icon: <Icons.Home /> },
  { name: "About", link: "#about", icon: <Icons.About /> },
  { name: "Education", link: "#education", icon: <Icons.Education /> },
  { name: "Projects", link: "#projects", icon: <Icons.Projects /> },
  { name: "", link: "#testimonials", icon: <Icons.Testimonials /> },
  {
    name: "Journey",
    link: "#journey",
    icon: <Icons.Journey />,
  },
  {
    name: "Experience",
    link: "#experience",
    icon: <Icons.Experience />,
  },
  { name: "Contact", link: "#contact", icon: <Icons.Contact /> },
];

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  // Use useEffect to update state after the component mounts
  useEffect(() => {
    setIsClient(true); // Set this flag after the initial render
  }, []); // Empty array ensures it runs once after initial render

  // Ensure the component only renders client-side content
  if (!isClient) return null; // Can return a loading spinner or skeleton if needed

  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-clip mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNavbar navItems={navItems} />
        <Suspense
          fallback={
            <NextTopLoader
              color="linear-gradient(to right, rgb(236, 72, 153), rgb(239, 68, 68), rgb(234, 179, 8))"
              speed={700}
              crawlSpeed={700}
              showAtBottom
            />
          }
        >
          <Hero />
          <Grid />
          <Education />
          <RecentProjects />
          <Client />
          <Journey />
          <Experience />
          <MyApproach />
          <Footer />
        </Suspense>
      </div>
    </main>
  );
}
