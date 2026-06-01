/**
 * EXTRACTED ANIMATION: 3D Burst & Text Reveals
 * 
 * Animation Logic:
 * - Word Fall: The heading text is split by spaces into spans. They start rotated 3D (rotateX: -40) and invisible, and fall into place as a staggered timeline.
 * - 3D Image Burst: Images start with a strong Z translation (-1200 to -1600), scaled down, and rotated in 3D space. 
 *   As you scroll, ScrollTrigger scrubs them to 0 on all 3D axes, creating a "burst" forward effect.
 */

"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ThreeDBurstAndTextReveals() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const img1Ref = useRef<HTMLImageElement>(null);
  const img2Ref = useRef<HTMLImageElement>(null);
  const img3Ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const heading = headingRef.current;
    const img1 = img1Ref.current;
    const img2 = img2Ref.current;
    const img3 = img3Ref.current;

    if (!section || !heading || !img1 || !img2 || !img3) return;

    // Helper to split text into words for animation
    function splitIntoWordSpans(el: HTMLElement) {
      const rawText = el.innerText.trim();
      const words = rawText.split(/\s+/);
      el.innerHTML = words
        .map((w) => `<span class="word-fall-wrap"><span class="word-fall" style="display:inline-block">${w}</span></span>`)
        .join(" ");
      return el.querySelectorAll<HTMLElement>(".word-fall");
    }

    const headWords = splitIntoWordSpans(heading);

    ctx = gsap.context(() => {
      // 1. Text Reveal Setup
      gsap.set(headWords, { y: -90, opacity: 0, rotateX: -40 });

      // 2. 3D Burst Setup (Start far back)
      gsap.set(img1, { transformPerspective: 900, z: -1200, rotateX: 35, rotateY: -40, x: -80, scale: 0.15, opacity: 0 });
      gsap.set(img2, { transformPerspective: 900, z: -1200, rotateX: -30, rotateY: 45, x: 80, scale: 0.15, opacity: 0 });
      gsap.set(img3, { transformPerspective: 900, z: -1600, rotateX: 20, rotateY: 10, x: 0, scale: 0.10, opacity: 0 });

      // Text Animation Timeline
      const wordTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          end: "center center",
          scrub: 0.6,
        },
      });

      wordTl.to(headWords, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.18,
      });

      // 3D Burst Animation Timeline
      const imgTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "center center",
          scrub: 0.6,
        },
      });

      imgTl.to(img1, { z: 0, rotateX: 0, rotateY: 0, x: 0, scale: 1, opacity: 1, ease: "power2.out", force3D: true }, 0);
      imgTl.to(img3, { z: 0, rotateX: 0, rotateY: 0, x: 0, scale: 1, opacity: 1, ease: "power2.out", force3D: true }, 0.12);
      imgTl.to(img2, { z: 0, rotateX: 0, rotateY: 0, x: 0, scale: 1, opacity: 1, ease: "power2.out", force3D: true }, 0.25);
    }, section);

    return () => ctx?.revert();
  }, []);

  return (
    <section ref={sectionRef} className="pt-20 pb-20 relative">
      <h2 ref={headingRef} className="text-6xl text-center mb-20 font-bold">
        Built To Back You
      </h2>
      
      <div className="flex justify-center gap-10">
        <img ref={img1Ref} src="/placeholder1.png" alt="img1" className="w-64 h-64 bg-gray-200" />
        <img ref={img2Ref} src="/placeholder2.png" alt="img2" className="w-64 h-64 bg-gray-300" />
        <img ref={img3Ref} src="/placeholder3.png" alt="img3" className="w-64 h-64 bg-gray-400" />
      </div>
    </section>
  );
}
