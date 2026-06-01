/**
 * EXTRACTED ANIMATION: Hero Text Stagger & Letter Bounce
 * 
 * Animation Logic:
 * - Text Stagger: Text is split character-by-character into inline spans. It starts flipped up (rotateX: -90, y: -80, opacity: 0). 
 *   On load, it animates in with a staggering bounce effect (ease: "back.out(1.4)").
 * - Letter Bounce: An event listener is attached to each letter span. On hover, it quickly moves up (y: -24) and bounces back down (y: 0).
 */

"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HeroTextStaggerAndBounce() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    const heading = headingRef.current;
    const section = sectionRef.current;

    if (!heading || !section) return;

    // Helper to split text into individual letter spans
    function splitLetters(el: HTMLElement) {
      const text = el.innerText;
      el.innerHTML = "";
      const spans: HTMLSpanElement[] = [];
      text.split("").forEach((char) => {
        const span = document.createElement("span");
        span.style.display = "inline-block";
        span.style.willChange = "transform, opacity";
        span.innerHTML = char === " " ? "&nbsp;" : char;
        el.appendChild(span);
        spans.push(span);
      });
      return spans;
    }

    const allLetters = splitLetters(heading);

    ctx = gsap.context(() => {
      // 1. Initial State (Hidden and flipped)
      gsap.set(allLetters, {
        y: -80,
        opacity: 0,
        rotateX: -90,
        transformOrigin: "top center",
      });

      // 2. Load-in Animation (Stagger)
      gsap.to(allLetters, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.0,
        ease: "back.out(1.4)",
        stagger: 0.08,
        delay: 0.2
      });

      // 3. Hover Interaction (Letter Bounce)
      allLetters.forEach((letter) => {
        let waving = false;
        letter.addEventListener("mouseenter", () => {
          if (waving) return;
          waving = true;
          // Move up quickly
          gsap.to(letter, {
            y: -24,
            duration: 0.2,
            ease: "power3.out",
            onComplete() {
              // Bounce back down
              gsap.to(letter, {
                y: 0,
                duration: 0.5,
                ease: "bounce.out",
                onComplete() {
                  waving = false;
                },
              });
            },
          });
        });
      });
    }, sectionRef);

    return () => ctx?.revert();
  }, []);

  return (
    <section ref={sectionRef} className="h-screen flex items-center justify-center bg-black">
      <h1 
        ref={headingRef} 
        className="text-8xl text-white font-bold uppercase cursor-default"
      >
        Stare Back
      </h1>
    </section>
  );
}
