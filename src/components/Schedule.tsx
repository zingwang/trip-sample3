"use client";

import ScrollReveal from "./ScrollReveal";

const days = [
  {
    day: 1,
    title: "도착 & 도톤보리",
    items: [
      "간사이공항 도착 (14:00)",
      "라피트로 난바역 이동",
      "호텔 체크인 후 짐 정리",
      "도톤보리 산책 & 글리코상 인증샷",
      "이치란 라멘으로 저녁",
    ],
  },
  {
    day: 2,
    title: "오사카 핵심 관광",
    items: [
      "오사카성 & 천수각 관람",
      "신사이바시 쇼핑",
      "구로몬 시장 점심 (참치회, 성게)",
      "덴덴타운 구경 (피규어, 전자제품)",
      "우메다 스카이빌딩 야경",
    ],
  },
  {
    day: 3,
    title: "교토 당일치기",
    items: [
      "한큐선으로 교토 이동 (40분)",
      "후시미이나리 신사 (천 개의 도리이)",
      "기요미즈데라 & 산넨자카 거리",
      "니시키 시장에서 간식",
      "오사카 복귀 후 현지 이자카야",
    ],
  },
  {
    day: 4,
    title: "마지막 쇼핑 & 귀국",
    items: [
      "아침 편의점 도시락으로 간단히",
      "돈키호테 마지막 쇼핑",
      "공항에서 면세품 구매",
      "인천공항 도착 (19:00)",
    ],
  },
];

export default function Schedule() {
  return (
    <section id="schedule" className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-custom">
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: "11px", color: "var(--text-tertiary)", letterSpacing: "0.2em", marginBottom: "16px" }}
          >
            Schedule
          </p>
          <h2
            className="font-light"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "48px" }}
          >
            4일간의 오사카, 한 눈에 보기.
          </h2>
        </ScrollReveal>

        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {days.map((day, i) => (
            <ScrollReveal key={day.day} delay={i * 100}>
              <div>
                <div className="flex items-center" style={{ gap: "12px", marginBottom: "16px" }}>
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "var(--primary)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 600,
                      fontSize: "14px",
                      flexShrink: 0,
                    }}
                  >
                    {day.day}
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 500, color: "var(--text-primary)" }}>
                    {day.title}
                  </h3>
                </div>
                <div style={{ paddingLeft: "20px", marginLeft: "20px", borderLeft: "2px solid var(--surface-elevated)" }}>
                  {day.items.map((item, j) => (
                    <div
                      key={j}
                      style={{
                        position: "relative",
                        padding: "12px 0 12px 24px",
                        fontSize: "14px",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          left: "-6px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          width: "10px",
                          height: "10px",
                          background: "var(--accent)",
                          borderRadius: "50%",
                        }}
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
