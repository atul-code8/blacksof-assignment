"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    title: "Role-based & SLA-driven",
    description:
      "Get alerts that match your responsibility without any notification clutter. One-click alert subscriptions and SLA-based escalations save time and make everyone efficient.",
  },
  {
    title: "Root-cause analysis",
    description:
      "Get alerts that tell you the root cause of the problem and history of its occurrence, based on real-time and historical building operations.",
  },
  {
    title: "Actionable solutions",
    description:
      "Replace reactive firefighting with direct resolution actions or recommendations to prevent failures, maintain peak performance, and keep your building one step ahead.",
  },
];

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Fade in hero text on load
      gsap.from(textRef.current?.children || [], {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      // Float animation for image on load
      const floatTl = gsap.timeline();
      floatTl
        .from(imageRef.current, {
          y: 160,
          opacity: 0.5,
          duration: 2,
          delay: 0.5,
          rotateX: 40,
          ease: "power3.out",
        })
        .to(imageRef.current, {
          y: 0,
          rotateX: 0,
          duration: 2,
          ease: "power3.out",
        });

      // Initial states
      gsap.set(".mobile-2", { opacity: 0 });
      gsap.set(".features-text-container", { opacity: 0 });
      const featureElements = gsap.utils.toArray<HTMLElement>(".feature-item");
      gsap.set(featureElements, { opacity: 0, y: 30 });

      // 1. Smooth time-based transition for the images (Not scrubbed)
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        onEnter: () => {
          gsap.to(".mobile-1", {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
            overwrite: "auto",
          });
          gsap.to(".mobile-2", {
            opacity: 1,
            duration: 0.8,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        },
        onLeaveBack: () => {
          gsap.to(".mobile-1", {
            opacity: 1,
            duration: 0.4,
            ease: "power2.inOut",
            overwrite: "auto",
          });
          gsap.to(".mobile-2", {
            opacity: 0,
            duration: 0.4,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        },
      });

      // Match media for responsive animations
      const mm = gsap.matchMedia(sectionRef);

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };

          // 2. Scrub timeline for pinning, tooltips, moving phone, and features
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=400%", // Longer scroll distance for the combined sequence
              pin: true,
              scrub: 1,
            },
          });

          scrollTl
            // Phase 1: Tooltips appear
            .fromTo(
              ".tooltip-1",
              { opacity: 0, x: -30, y: 10 },
              { opacity: 1, x: 0, y: 0, duration: 1 },
              0.2,
            )
            .fromTo(
              ".tooltip-2",
              { opacity: 0, x: 30, y: 10 },
              { opacity: 1, x: 0, y: 0, duration: 1 },
              0.4,
            )
            .fromTo(
              ".tooltip-3",
              { opacity: 0, x: -30, y: 10 },
              { opacity: 1, x: 0, y: 0, duration: 1 },
              0.6,
            )

            // Phase 2: Transition to Alert Features
            // Hero text and tooltips fade out
            .to(textRef.current, { opacity: 0, y: -50, duration: 1 }, 2)
            .to(
              [".tooltip-1", ".tooltip-2", ".tooltip-3"],
              { opacity: 0, scale: 0.9, duration: 1 },
              2,
            )

            // Phone moves
            .fromTo(
              imageRef.current,
              { xPercent: 0, x: 0, scale: 1, y: 0 },
              {
                xPercent: isDesktop ? 50 : 0, // Move to right on desktop, stay center on mobile
                x: isDesktop ? "10vw" : 0,
                scale: isDesktop ? 1 : 1,
                y: isDesktop ? -100 : 0,
                duration: 1.5,
                ease: "power2.inOut",
              },
              2,
            )

            // Features container fades in
            .fromTo(".features-text-container", { opacity: 0 }, { opacity: 1, duration: 1 }, 2.5);

          // Phase 3: Sequentially animate features
          featureElements.forEach((feature, i) => {
            const startTime = 3.5 + i * 1.5;

            // Feature activates (slides up and fades in)
            scrollTl.fromTo(
              feature,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.8, ease: "power2.inOut" },
              startTime,
            );

            // Deactivate feature if not the last one (slides up and fades out)
            if (i < featureElements.length - 1) {
              scrollTl.fromTo(
                feature,
                { opacity: 1, y: 0 },
                { opacity: 0, y: -30, duration: 0.8, ease: "power2.inOut", immediateRender: false },
                startTime + 1.5,
              );
            }
          });
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-linear-to-b from-white via-[#F0F4F8] to-white overflow-hidden"
    >
      <div className="relative min-h-screen w-full flex flex-col items-center pt-32">
        {/* Animated background accents */}
        <div
          aria-hidden="true"
          className="hero-bg-accent absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/8 rounded-full blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hero-bg-accent absolute bottom-1/3 -right-20 w-96 h-96 bg-blue-500/12 rounded-full blur-[100px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hero-bg-accent absolute top-1/4 -right-20 w-96 h-96 bg-blue-500/8 rounded-full blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hero-bg-accent absolute bottom-1/3 -left-20 w-96 h-96 bg-blue-500/12 rounded-full blur-[100px] pointer-events-none"
        />

        {/* HERO TEXT */}
        <div
          ref={textRef}
          className="container-custom text-center relative z-10"
        >
          <p className="text-primary text-xs sm:text-sm font-medium tracking-wider uppercase mb-4">
            Appu Powered by Smart Alerts
          </p>
          <h1 className="text-4xl md:text-6xl font-light max-w-4xl mx-auto leading-[1.1] text-dark">
            Making alerts{" "}
            <span className="text-dark font-medium">relevant,</span>{" "}
            <span className="text-dark font-medium">personalized,</span> and{" "}
            <span className="font-medium">directly actionable</span>
          </h1>
        </div>

        {/* FEATURES TEXT (Initially hidden) */}
        <div
          ref={featuresRef}
          className="features-text-container absolute inset-0 pt-32 container-custom z-20 pointer-events-none flex flex-col md:justify-center"
        >
          <div className="w-full md:w-[45%] space-y-12 md:space-y-16 pointer-events-auto">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl mt-12 font-light text-dark leading-tight mb-6 md:mb-8">
                Redefining what <span className="font-medium">alerts</span>{" "}
                should do for you
              </h2>
              <p className="text-gray text-base md:text-lg leading-relaxed mb-6">
                Operations teams shouldn't be bombarded with irrelevant, static,
                and stagnating alerts that increase overhead instead of reducing
                it.
              </p>
              <p className="text-gray text-base md:text-lg leading-relaxed hidden md:block">
                Smart Alerts by DeJoule is redefining how alerts should speak to
                you—personalized, actionable, and like an intelligent teammate,
                always guiding you with clear, corrective steps.
              </p>
            </div>

            <div className="relative h-[250px] w-full mt-12">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="feature-item absolute top-0 left-0 w-full opacity-0 translate-y-10"
                >
                  <h3 className="text-xl md:text-2xl font-medium text-primary mb-2 md:mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray text-sm md:text-base leading-relaxed max-w-lg">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* THE PHONE */}
        <div
          ref={imageRef}
          className="relative mt-12 md:mt-0 md:absolute md:-bottom-20 w-full max-w-3xl aspect-20/12 px-4 mx-auto z-10"
        >
          <Image
            src="/images/mobile 1.png"
            alt="DeJoule App Interface"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="mobile-1 object-contain"
            priority
          />
          <Image
            src="/images/mobile 1.png"
            alt="DeJoule App Interface Alerts"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="mobile-2 object-contain"
            priority
          />

          {/* Bottom fade overlay to hide image edges */}
          <div
            aria-hidden="true"
            className="absolute -bottom-2 left-0 -right-16 h-[60%] bg-linear-to-t from-white to-transparent z-10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute z-10 -bottom-8 left-[70%] w-40 h-40 bg-white rounded-full blur-[50px] pointer-events-none"
          ></div>

          {/* Tooltips */}
          <div className="tooltip-1 absolute top-[15%] right-[5%] md:right-[-15%] bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.08)] max-w-[280px] z-20 hidden sm:block border border-gray/10">
            <div className="flex items-center gap-2 mb-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L2 20H22L12 2Z"
                  fill="#F97316"
                  fillOpacity="0.1"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 9V14"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="17" r="1.5" fill="#F97316" />
              </svg>
              <h4 className="text-[13px] font-semibold text-dark">
                Smart alert from Dejoule
              </h4>
            </div>
            <h5 className="text-[11px] font-bold text-primary uppercase mb-1">
              CHILLER 2 250TR SJPL TRIPPED
            </h5>
            <p className="text-[11px] text-gray leading-relaxed">
              Chiller tripped due to high discharge pressure caused by
              insufficient cooling tower operation...
            </p>
          </div>

          <div className="tooltip-2 absolute top-[40%] left-[5%] md:left-[-15%] bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.08)] max-w-[280px] z-20 hidden sm:block border border-gray/10">
            <div className="flex items-center gap-2 mb-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L2 20H22L12 2Z"
                  fill="#F97316"
                  fillOpacity="0.1"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 9V14"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="17" r="1.5" fill="#F97316" />
              </svg>
              <h4 className="text-[13px] font-semibold text-dark">
                Smart alert from Dejoule
              </h4>
            </div>
            <h5 className="text-[11px] font-bold text-primary uppercase mb-1">
              4F NW CORRIDOR AHU AREA OVERCOOLED
            </h5>
            <p className="text-[11px] text-gray leading-relaxed">
              4F NW Corridor area is overcooled where the area temperature is
              below the setpoint while the valve...
            </p>
          </div>

          <div className="tooltip-3 absolute top-[65%] right-[5%] md:right-[-5%] bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.08)] max-w-[280px] z-20 hidden sm:block border border-gray/10">
            <div className="flex items-center gap-2 mb-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L2 20H22L12 2Z"
                  fill="#F97316"
                  fillOpacity="0.1"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 9V14"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="17" r="1.5" fill="#F97316" />
              </svg>
              <h4 className="text-[13px] font-semibold text-dark">
                Smart alert from Dejoule
              </h4>
            </div>
            <h5 className="text-[11px] font-bold text-primary uppercase mb-1">
              CHILLED WATER PUMP 1 MAINTAINANCE REQUIRED
            </h5>
            <p className="text-[11px] text-gray leading-relaxed">
              Low power consumption detected for CHWP possibly due to blocked
              strainer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
