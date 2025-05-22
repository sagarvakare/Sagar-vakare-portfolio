"use client";

import Link from "next/link";
import { useEffect } from "react";
import { toast } from "sonner";

import { BackgroundBeamsWithCollision } from "@/components/ui/BackgroundBeamWithCollision";

export default function NotFound() {
  useEffect(() => {
    toast.info("This page could not be found.");
  }, []);

  return (
    <>
      <BackgroundBeamsWithCollision className="bg-gradient-to-r from-purple-500 to-indigo-600">
        <div className="flex flex-col items-center justify-center text-center space-y-6 min-h-screen">
          <h3 className="font-light text-md  text-transparent bg-clip-text bg-gradient-to-r text-white">
            try again
          </h3>

          <Link href="/" passHref rel="preload">
            <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
              Back
            </button>
          </Link>
        </div>
      </BackgroundBeamsWithCollision>
    </>
  );
}
