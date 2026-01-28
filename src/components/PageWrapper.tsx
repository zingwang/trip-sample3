"use client";

import { useEffect, useState, ReactNode } from "react";
import IntroAnimation from "./IntroAnimation";

interface PageWrapperProps {
  children: ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  const [showIntro, setShowIntro] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    document.body.classList.add("loading");

    return () => {
      document.body.classList.remove("loading", "loaded");
    };
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    document.body.classList.remove("loading");
    document.body.classList.add("loaded");
    setTimeout(() => setIsLoaded(true), 100);
  };

  return (
    <>
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      <div
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      >
        {children}
      </div>
    </>
  );
}
