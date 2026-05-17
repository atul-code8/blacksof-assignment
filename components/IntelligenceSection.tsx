"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Card {
  id: number;
  label: string;
  title: string;
  description: string;
  image: string;
  color: string;
  details?: string[];
}

const IntelligenceSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const response = await fetch("/api/cards");
        if (response.ok) {
          const data = await response.json();
          setCards(data);
        } else {
          console.error("Failed to fetch cards");
        }
      } catch (error) {
        console.error("Error fetching cards:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCards();
  }, []);

  useEffect(() => {
    if (isLoading || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Pinning and stacking effect
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${cards.length * 100}%`,
          pin: true,
          scrub: 1,
        },
      });

      cardsRef.current.forEach((card, index) => {
        if (index === 0) return; // First card is already visible

        tl.fromTo(
          card,
          { yPercent: 100 },
          {
            yPercent: 0,
            duration: 1,
            ease: "none",
          },
          index * 1,
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isLoading, cards]);

  if (isLoading) {
    return (
      <section className="relative min-h-screen py-20 bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-20 bg-white"
    >
      <div className="container-custom">
        <div className="mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Return on Intelligence
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-4xl md:text-5xl font-light max-w-xl text-dark leading-tight">
              Smarter buildings don't just function.{" "}
              <span className="text-dark font-medium">They deliver value.</span>
            </h2>
            <p className="text-gray text-sm max-w-xs leading-relaxed">
              When systems think, buildings give back. DeJoule turns every
              minute into measurable gain across{" "}
              <span className="font-medium text-dark">
                energy, uptime, and user satisfaction.
              </span>
            </p>
          </div>
        </div>

        <div className="relative h-[70vh] md:h-[600px]">
          {cards.map((card, index) => (
            <div
              key={card.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="absolute inset-0 w-full h-full rounded-[40px] border border-gray/10 shadow-xl overflow-hidden flex flex-col md:flex-row"
              style={{
                backgroundColor: card.color,
                zIndex: index + 1,
                top: index * 10, // Slight offset for stack effect when partially visible
              }}
              aria-labelledby={`card-title-${card.id}`}
              role="article"
            >
              <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium text-dark">
                    {card.label}
                  </span>
                </div>

                <h3 id={`card-title-${card.id}`} className="text-xl md:text-2xl font-medium mb-6 text-dark max-w-sm">
                  {card.title}
                </h3>

                <p className="text-gray text-sm md:text-base mb-8 max-w-md">
                  {card.description}
                </p>

                {card.details && (
                  <ul className="space-y-3 mb-8" aria-label="Feature details">
                    {card.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center justify-between py-2 border-b border-gray/10 group cursor-pointer hover:border-primary transition-colors focus-within:border-primary"
                        tabIndex={0}
                      >
                        <span className="text-sm font-medium text-dark">
                          {detail}
                        </span>
                        <span className="text-primary text-lg" aria-hidden="true">+</span>
                      </li>
                    ))}
                  </ul>
                )}

                <button 
                  type="button"
                  className="self-start px-8 py-4 rounded-full border border-primary/10 text-primary text-lg font-medium hover:bg-primary hover:text-white transition-all shadow-inner shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  See how it works
                </button>
              </div>

              <div className="flex-1 relative bg-white m-4 rounded-[30px] overflow-hidden shadow-inner hidden md:block">
                <Image
                  src={card.image}
                  alt={`${card.label} illustration`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-8"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntelligenceSection;
