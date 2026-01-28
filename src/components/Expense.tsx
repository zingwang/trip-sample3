"use client";

import ScrollReveal from "./ScrollReveal";

const expenses = [
  { label: "항공권 (진에어 왕복)", amount: "280,000원" },
  { label: "숙소 (3박)", amount: "320,000원" },
  { label: "교통비 (라피트, 지하철 등)", amount: "45,000원" },
  { label: "식비", amount: "150,000원" },
  { label: "입장료 & 기타", amount: "25,000원" },
  { label: "쇼핑", amount: "30,000원" },
];

export default function Expense() {
  return (
    <section id="expense" className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-custom" style={{ maxWidth: "600px" }}>
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: "11px", color: "var(--text-tertiary)", letterSpacing: "0.2em", marginBottom: "16px" }}
          >
            Expense
          </p>
          <h2
            className="font-light"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "48px" }}
          >
            총 경비 정리.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: "#fff", border: "1px solid var(--border-color)" }}
          >
            {expenses.map((item, i) => (
              <div
                key={item.label}
                className="flex justify-between"
                style={{
                  padding: "16px 20px",
                  borderBottom: i < expenses.length - 1 ? "1px solid var(--border-color)" : "none",
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                }}
              >
                <span>{item.label}</span>
                <span>{item.amount}</span>
              </div>
            ))}
            <div
              className="flex justify-between"
              style={{
                padding: "16px 20px",
                background: "var(--primary)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              <span>총 합계</span>
              <span>850,000원</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
