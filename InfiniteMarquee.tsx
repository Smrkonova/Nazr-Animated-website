/**
 * EXTRACTED ANIMATION: Infinite Marquee
 * 
 * Animation Logic:
 * - This animation is primarily driven by pure CSS in the project (usually in globals.css).
 * - A parent `.marquee-container` handles the overflow.
 * - The child `.marquee-content` contains duplicate sets of items to create a seamless loop.
 * - A CSS keyframe animation translates the content from translateX(0) to translateX(-50%).
 */

import React from "react";

const marqueeItems = ["For Kalesh-Free Nights", "Creep Repellant Technology", "Boundary-Aware Design"];

export default function InfiniteMarquee() {
  return (
    <div className="relative w-full overflow-hidden bg-white py-4 border-y border-gray-200">
      
      {/* 
        Note: To make this work, add this to your global CSS:
        
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      */}
      
      <div className="flex w-[200%] animate-marquee">
        {/* We duplicate the array to ensure a seamless infinite scroll */}
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <div key={i} className="flex items-center gap-8 md:gap-12 lg:gap-16 px-8">
            <span className="text-gray-400 font-bold tracking-wider text-5xl uppercase whitespace-nowrap">
              {item}
            </span>
            <span className="text-3xl">🦉</span>
          </div>
        ))}
      </div>
    </div>
  );
}
