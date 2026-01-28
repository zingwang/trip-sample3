"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass-dark" : ""
      }`}
      style={{ padding: isScrolled ? "16px 0" : "24px 0" }}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between">
          <a
            href="#"
            className="text-sm font-medium tracking-widest uppercase"
            style={{ color: isScrolled ? "var(--text-primary)" : "#fff", letterSpacing: "0.15em" }}
          >
            Osaka 2024
          </a>
          <div className="hidden sm:flex items-center" style={{ gap: "32px" }}>
            {["Schedule", "Eat", "Stay", "Tips"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link text-xs tracking-widest uppercase transition-colors duration-300"
                style={{ color: isScrolled ? "var(--text-tertiary)" : "rgba(255,255,255,0.7)", letterSpacing: "0.12em" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
