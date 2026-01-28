"use client";

import ScrollReveal from "./ScrollReveal";

const pros = [
  "난바역 도보 5분, 도톤보리 3분",
  "깔끔한 시설 & 넓은 욕조",
  "1층 카페에서 무료 커피",
  "밤늦게 돌아다녀도 안심",
];

const cons = [
  { text: "방이 넓진 않다", note: "어차피 방에 있는 시간이 적었다" },
  { text: "엘리베이터가 느리다", note: "하지만 그게 일본 감성" },
];

export default function Stay() {
  return (
    <section id="stay" className="section-padding">
      <div className="container-custom">
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: "11px", color: "var(--text-tertiary)", letterSpacing: "0.2em", marginBottom: "16px" }}
          >
            Stay
          </p>
          <h2
            className="font-light"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "48px" }}
          >
            난바 한복판, 모든 게 걸어서 5분.
          </h2>
        </ScrollReveal>

        {/* Hotel Image with Passport Stamp */}
        <ScrollReveal delay={100}>
          <div
            className="rounded-2xl overflow-hidden relative"
            style={{ marginBottom: "32px", aspectRatio: "16/9" }}
          >
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"
              alt="Hotel room"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Passport Stamp Overlay */}
            <div
              className="absolute"
              style={{
                bottom: "16px",
                right: "16px",
                width: "90px",
                height: "90px",
                opacity: 0.5,
                transform: "rotate(-12deg)",
              }}
            >
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="46" stroke="var(--primary)" strokeWidth="2.5" />
                <circle cx="50" cy="50" r="40" stroke="var(--primary)" strokeWidth="1.5" />
                <text
                  x="50"
                  y="38"
                  textAnchor="middle"
                  fill="var(--primary)"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="0.1em"
                >
                  OSAKA
                </text>
                <text
                  x="50"
                  y="52"
                  textAnchor="middle"
                  fill="var(--primary)"
                  fontSize="8"
                  letterSpacing="0.05em"
                >
                  2024
                </text>
                <line x1="25" y1="58" x2="75" y2="58" stroke="var(--primary)" strokeWidth="0.8" />
                <text
                  x="50"
                  y="68"
                  textAnchor="middle"
                  fill="var(--primary)"
                  fontSize="6"
                  letterSpacing="0.15em"
                >
                  JAPAN
                </text>
              </svg>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2" style={{ gap: "24px" }}>
          {/* Pros */}
          <ScrollReveal delay={200} direction="left">
            <div className="card">
              <p
                className="uppercase tracking-widest"
                style={{ fontSize: "10px", color: "var(--accent-2)", letterSpacing: "0.15em", marginBottom: "20px" }}
              >
                Good
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {pros.map((pro, i) => (
                  <li key={i} className="flex items-start" style={{ gap: "10px" }}>
                    <span style={{ color: "var(--accent-2)", flexShrink: 0, marginTop: "2px" }}>+</span>
                    <span style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Cons */}
          <ScrollReveal delay={300} direction="right">
            <div className="card">
              <p
                className="uppercase tracking-widest"
                style={{ fontSize: "10px", color: "var(--accent)", letterSpacing: "0.15em", marginBottom: "20px" }}
              >
                Note
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {cons.map((con, i) => (
                  <li key={i}>
                    <div className="flex items-start" style={{ gap: "10px" }}>
                      <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: "2px" }}>-</span>
                      <span style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6 }}>{con.text}</span>
                    </div>
                    <p
                      className="italic"
                      style={{ fontSize: "13px", color: "var(--text-tertiary)", marginTop: "4px", paddingLeft: "18px" }}
                    >
                      ({con.note})
                    </p>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: "24px", fontWeight: 600, color: "var(--primary)", fontSize: "14px" }}>
                3박 약 32만원
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
