/**
 * EXTRACTED ANIMATION: The Scenario Card Stack
 * 
 * Animation Logic:
 * - Uses gsap.matchMedia() for different mobile/desktop scroll calculations.
 * - Cards start off-screen (110vh below).
 * - As the user scrolls through the 500vh pinned section, ScrollTrigger scrubs the timeline.
 * - Each card flies in (y: 0), centers itself, and rotates to a specific target angle (9, 6, 3, 0 degrees).
 * - gsap.utils.interpolate is used for smooth math calculations based on scroll progress.
 */

"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const cards = [
  { text: "Card 1 Text", highlight: "Highlight", suffix: ".", img: "/placeholder.png" },
  { text: "Card 2 Text", highlight: "Highlight", suffix: ".", img: "/placeholder.png" },
  { text: "Card 3 Text", highlight: "Highlight", suffix: ".", img: "/placeholder.png" },
  { text: "Card 4 Text", highlight: "Highlight", suffix: ".", img: "/placeholder.png" },
];

export default function ScenarioCardStack() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

      ctx = gsap.context(() => {
        const cardsArray = gsap.utils.toArray<HTMLElement>(".scenario-card");
        if (!cardsArray.length) return;

        const mmCards = gsap.matchMedia();
        const targetRotations = [9, 6, 3, 0];

        // Desktop Animation
        mmCards.add("(min-width: 768px)", () => {
          const stableVH = document.documentElement.clientHeight;
          const offScreen = stableVH * 1.1;
          gsap.set(cardsArray, { y: offScreen, xPercent: -50, yPercent: -50, left: "50%", rotation: 0 });
          const remainingDesktopCards = cardsArray.slice(1);

          ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            onEnter: () => {
              const tl = gsap.timeline();
              tl.to(cardsArray[0], {
                y: 0,
                xPercent: -50,
                yPercent: -50,
                duration: 0.8,
                ease: "power2.out",
              }).to(
                cardsArray[0],
                {
                  rotation: targetRotations[0],
                  duration: 0.6,
                  ease: "power2.out",
                },
                "-=0.7"
              );
            },
            onLeaveBack: () => {
              const tl = gsap.timeline();
              tl.to(cardsArray[0], {
                rotation: 0,
                duration: 0.3,
              }).to(cardsArray[0], {
                y: offScreen,
                xPercent: -50,
                yPercent: -50,
                duration: 0.5,
                ease: "power2.in",
              });
            },
            onUpdate(self) {
              const p = self.progress;
              const n = cardsArray.length;
              const cardDist = 1 / n;

              remainingDesktopCards.forEach((card, i) => {
                const phaseStart = (i + 1) * cardDist;
                const phaseEnd = phaseStart + cardDist;
                const targetRot = targetRotations[i + 1] || 0;

                if (p < phaseStart) {
                  gsap.set(card, { y: offScreen, xPercent: -50, yPercent: -50, rotation: 0 });
                } else if (p < phaseEnd) {
                  const sp = (p - phaseStart) / cardDist;
                  const moveEnd = 0.95;
                  const rotateStart = 0.05;

                  if (sp < moveEnd) {
                    const ssp = sp / moveEnd;
                    const esp = 1 - Math.pow(1 - ssp, 2);
                    gsap.set(card, {
                      y: gsap.utils.interpolate(offScreen, 0, esp),
                      left: "50%",
                      xPercent: -50,
                      yPercent: -50,
                    });
                  } else {
                    gsap.set(card, { y: 0, xPercent: -50, yPercent: -50 });
                  }

                  if (sp < rotateStart) {
                    gsap.set(card, { rotation: 0 });
                  } else {
                    const ssp = (sp - rotateStart) / (1 - rotateStart);
                    gsap.set(card, { rotation: gsap.utils.interpolate(0, targetRot, ssp) });
                  }
                } else {
                  gsap.set(card, { y: 0, xPercent: -50, yPercent: -50, rotation: targetRot });
                }
              });
            },
          });
        });

        // Mobile Animation (similar but handles Y/X differently)
        mmCards.add("(max-width: 767px)", () => {
          /* Mobile specific scroll logic... */
        });
      }, section);

    return () => ctx?.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "transparent", zIndex: 60, height: "500vh" }} className="relative">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <div id="card-stack" className="absolute inset-0">
          {cards.map((card, i) => (
            <div
              key={i}
              className="scenario-card bg-white border border-black rounded-2xl absolute left-1/2 top-1/2 p-6"
              style={{ zIndex: i + 1, width: "300px", height: "400px" }}
            >
              <h3>{card.text}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
