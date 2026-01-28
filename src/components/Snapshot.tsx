"use client";

import ScrollReveal from "./ScrollReveal";

const snapshots = [
  { icon: "📅", label: "일정", value: "3박 4일" },
  { icon: "💰", label: "총 비용", value: "약 85만원" },
  { icon: "🏨", label: "숙소", value: "난바 지역" },
  { icon: "✈️", label: "항공", value: "진에어" },
];

export default function Snapshot() {
  return (
    <section id="snapshot" className="section-padding">
      <div className="container-custom">
        <ScrollReveal>
          <p
            className="text-center uppercase tracking-widest"
            style={{ fontSize: "11px", color: "var(--text-tertiary)", letterSpacing: "0.2em", marginBottom: "48px" }}
          >
            Travel Snapshot
          </p>
        </ScrollReveal>

        <div
          className="grid grid-cols-2 sm:grid-cols-4"
          style={{ gap: "16px" }}
        >
          {snapshots.map((item, i) => (
            <ScrollReveal key={item.label} delay={i * 80} direction={i % 2 === 0 ? "up" : "down"} scale>
              <div
                className="text-center rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                style={{ padding: "28px 16px", background: "#fff", border: "1px solid var(--border-color)" }}
              >
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>{item.icon}</div>
                <p
                  className="uppercase tracking-widest"
                  style={{ fontSize: "10px", color: "var(--text-tertiary)", letterSpacing: "0.15em", marginBottom: "6px" }}
                >
                  {item.label}
                </p>
                <p className="font-medium" style={{ fontSize: "14px", color: "var(--text-primary)" }}>
                  {item.value}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
