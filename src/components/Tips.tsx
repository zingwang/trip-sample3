"use client";

import ScrollReveal from "./ScrollReveal";

const tips = [
  { category: "교통패스", text: "오사카 주유패스 vs 이코카. 관광지 입장 많이 할 거면 주유패스. 이동만 하면 이코카." },
  { category: "환전", text: "공항보다 난바역 근처 환전소가 환율 좋음. 트래블월렛 카드도 유용." },
  { category: "줄서기", text: "인기 맛집은 오픈 시간 맞춰서 가면 줄 안 섬. 점심 피크(12~1시)는 피하기." },
  { category: "교토", text: "한큐선 이용하면 400엔으로 저렴하게 이동 가능. JR보다 쌈." },
  { category: "콘센트", text: "110V, A타입. 한국 플러그 안 맞으니 어댑터 필수." },
  { category: "언어", text: "관광지는 한국어 메뉴 많음. 파파고, 구글 번역 앱 준비하면 편함." },
];

export default function Tips() {
  return (
    <section id="tips" className="section-padding">
      <div className="container-custom" style={{ maxWidth: "680px" }}>
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: "11px", color: "var(--text-tertiary)", letterSpacing: "0.2em", marginBottom: "16px" }}
          >
            Practical Tips
          </p>
          <h2
            className="font-light"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "40px" }}
          >
            가기 전에 알면 좋은 것들.
          </h2>
        </ScrollReveal>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {tips.map((tip, i) => (
            <ScrollReveal key={tip.category} delay={i * 60} direction="right">
              <div
                className="flex items-start"
                style={{
                  gap: "16px",
                  padding: "18px 0",
                  borderBottom: i < tips.length - 1 ? "1px solid var(--border-color)" : "none",
                }}
              >
                <span
                  className="uppercase tracking-widest flex-shrink-0"
                  style={{
                    fontSize: "10px",
                    color: "var(--primary)",
                    letterSpacing: "0.1em",
                    width: "64px",
                    paddingTop: "3px",
                  }}
                >
                  {tip.category}
                </span>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                  {tip.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
