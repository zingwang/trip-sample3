"use client";

import { useEffect, useRef } from "react";
import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const vh = window.innerHeight;
        if (scrollY < vh) {
          const ratio = scrollY / vh;
          if (bgRef.current) {
            bgRef.current.style.transform = `translateY(${scrollY * 0.3}px) scale(1.1)`;
          }
          if (contentRef.current) {
            contentRef.current.style.opacity = `${1 - ratio * 0.8}`;
            contentRef.current.style.transform = `translateY(${-scrollY * 0.15}px)`;
          }
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex items-center justify-center overflow-hidden" style={{ minHeight: "100vh" }}>
      {/* Background Image with parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          transform: "scale(1.1)",
          willChange: "transform",
        }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.45) 100%)" }}
      />

      {/* Floating Clouds */}
      <div
        className="absolute"
        style={{
          top: "15%",
          left: "-10%",
          width: "40%",
          height: "60px",
          background: "rgba(255,255,255,0.12)",
          borderRadius: "50%",
          filter: "blur(40px)",
          animation: "cloudDrift 35s ease-in-out infinite",
          willChange: "transform",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "35%",
          right: "-5%",
          width: "30%",
          height: "50px",
          background: "rgba(255,255,255,0.12)",
          borderRadius: "50%",
          filter: "blur(35px)",
          animation: "cloudDrift 42s ease-in-out infinite reverse",
          willChange: "transform",
        }}
      />

      {/* Content with fade-out on scroll */}
      <div
        ref={contentRef}
        className="relative z-10 text-center"
        style={{ padding: "0 24px", willChange: "opacity, transform" }}
      >
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", letterSpacing: "0.25em", marginBottom: "20px" }}
          >
            A Personal Travel Log
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h1
            className="font-light"
            style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)", color: "#fff", lineHeight: 1.1, letterSpacing: "-0.02em" }}
          >
            Osaka,<br />
            <span className="italic font-normal" style={{ color: "rgba(255,255,255,0.85)" }}>Eat & Walk</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p
            className="font-light"
            style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)", color: "rgba(255,255,255,0.75)", marginTop: "24px", lineHeight: 1.7 }}
          >
            3박 4일, 먹고 걷고 또 먹은 오사카
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="flex items-center justify-center flex-wrap" style={{ gap: "12px", marginTop: "40px" }}>
            <a href="#eat" className="btn-primary">View Food</a>
            <a
              href="#schedule"
              className="btn-secondary"
              style={{ color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}
            >
              View Schedule
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ opacity: 0.5 }}>
        <div
          className="w-5 h-8 rounded-full flex items-start justify-center"
          style={{ padding: "6px", border: "1.5px solid rgba(255,255,255,0.4)" }}
        >
          <div
            className="w-1 h-2 rounded-full"
            style={{ background: "rgba(255,255,255,0.7)", animation: "scrollDot 1.5s ease-in-out infinite" }}
          />
        </div>
        <style jsx>{`
          @keyframes scrollDot {
            0%, 100% { transform: translateY(0); opacity: 1; }
            50% { transform: translateY(6px); opacity: 0.4; }
          }
        `}</style>
      </div>
    </section>
  );
}
