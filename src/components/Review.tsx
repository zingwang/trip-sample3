"use client";

import ScrollReveal from "./ScrollReveal";

export default function Review() {
  return (
    <section
      id="review"
      className="section-padding"
      style={{
        background: "linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)",
        textAlign: "center",
      }}
    >
      <div className="container-custom">
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", letterSpacing: "0.2em", marginBottom: "16px" }}
          >
            Review
          </p>
          <h2
            className="font-light"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", color: "#fff", lineHeight: 1.4, marginBottom: "24px" }}
          >
            여행을 마치며.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <p
            className="italic"
            style={{
              fontSize: "1.1rem",
              color: "#fff",
              lineHeight: 1.9,
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            "혼자여도 전혀 심심하지 않았던 오사카.<br />
            먹고, 걷고, 또 먹고.<br />
            다음엔 유니버셜 스튜디오 도전!"
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div style={{ marginTop: "24px", fontSize: "1.5rem" }}>
            ⭐⭐⭐⭐⭐
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
