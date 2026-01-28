"use client";

import ScrollReveal from "./ScrollReveal";

const items = [
  { icon: "🔌", label: "멀티어댑터" },
  { icon: "🔋", label: "보조배터리" },
  { icon: "👟", label: "편한 운동화" },
  { icon: "☂️", label: "접이식 우산" },
  { icon: "💊", label: "상비약" },
  { icon: "📱", label: "포켓와이파이" },
  { icon: "🧴", label: "세면도구" },
  { icon: "💳", label: "트래블카드" },
];

export default function Packing() {
  return (
    <section id="packing" className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-custom">
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: "11px", color: "var(--text-tertiary)", letterSpacing: "0.2em", marginBottom: "16px" }}
          >
            Packing List
          </p>
          <h2
            className="font-light"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "48px" }}
          >
            챙겨간 것들.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-4" style={{ gap: "12px" }}>
          {items.map((item, i) => (
            <ScrollReveal key={item.label} delay={i * 50}>
              <div
                className="flex items-center rounded-xl transition-all duration-300 hover:border-primary"
                style={{
                  gap: "10px",
                  padding: "16px",
                  background: "#fff",
                  border: "1px solid var(--border-color)",
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
