"use client";

import { useEffect, useState } from "react";

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState(0);
  const [lineWidth, setLineWidth] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 200);
    const t2 = setTimeout(() => setLineWidth(100), 400);
    const t3 = setTimeout(() => setPhase(2), 2200);
    const t4 = setTimeout(() => onComplete(), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        background: "linear-gradient(180deg, #fafbfd 0%, #fff5f3 50%, #fff0eb 100%)",
        opacity: phase === 2 ? 0 : 1,
        transition: "opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {/* Soft ambient circles */}
      <div
        className="absolute rounded-full"
        style={{
          width: "400px",
          height: "400px",
          top: "20%",
          right: "-10%",
          background: "radial-gradient(circle, rgba(232, 90, 79, 0.08) 0%, transparent 70%)",
          animation: "introFloat 4s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: "300px",
          height: "300px",
          bottom: "15%",
          left: "-5%",
          background: "radial-gradient(circle, rgba(248, 183, 57, 0.06) 0%, transparent 70%)",
          animation: "introFloat 5s ease-in-out infinite reverse",
        }}
      />

      {/* Center content */}
      <div className="relative z-10 text-center" style={{ padding: "0 24px" }}>
        <p
          className="uppercase tracking-widest"
          style={{
            fontSize: "10px",
            color: "#8b95a5",
            letterSpacing: "0.3em",
            marginBottom: "20px",
            opacity: phase >= 1 ? 1 : 0,
            transform: phase >= 1 ? "translateY(0)" : "translateY(12px)",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          A Personal Travel Log
        </p>

        <h1
          className="font-light"
          style={{
            fontSize: "clamp(2rem, 6vw, 3.5rem)",
            color: "#1a1a2e",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            opacity: phase >= 1 ? 1 : 0,
            transform: phase >= 1 ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
          }}
        >
          Osaka,{" "}
          <span className="italic" style={{ color: "#e85a4f" }}>
            Eat & Walk
          </span>
        </h1>

        {/* Animated line */}
        <div
          style={{
            width: "60px",
            height: "1px",
            margin: "24px auto",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${lineWidth}%`,
              height: "100%",
              background: "linear-gradient(90deg, #e85a4f, #f8b739)",
              transition: "width 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </div>

        <p
          className="font-light"
          style={{
            fontSize: "clamp(0.85rem, 2vw, 1rem)",
            color: "#8b95a5",
            lineHeight: 1.6,
            opacity: phase >= 1 ? 1 : 0,
            transform: phase >= 1 ? "translateY(0)" : "translateY(12px)",
            transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
          }}
        >
          3박 4일, 먹고 걷고 또 먹은 오사카
        </p>
      </div>

      {/* Minimal wave at bottom */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        style={{ height: "80px", opacity: phase >= 1 ? 0.3 : 0, transition: "opacity 1s ease 0.5s" }}
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 Q200,30 400,50 T800,40 T1200,55 L1200,80 L0,80 Z"
          fill="#e85a4f"
          opacity="0.15"
        />
        <path
          d="M0,65 Q300,45 600,60 T1200,50 L1200,80 L0,80 Z"
          fill="#e85a4f"
          opacity="0.08"
        />
      </svg>
    </div>
  );
}
