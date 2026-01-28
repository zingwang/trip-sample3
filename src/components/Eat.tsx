"use client";

import { useCallback } from "react";
import ScrollReveal from "./ScrollReveal";

const meals = [
  {
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80",
    title: "이치란 라멘",
    comment: "혼밥 맞춤 1인석. 진한 돈코츠 국물에 면 경도와 농도를 취향대로. 첫날 밤의 완벽한 한 그릇.",
    tag: "저녁",
    price: "1,180엔",
  },
  {
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80",
    title: "구로몬 시장 참치회",
    comment: "신선한 참치회와 성게를 시장 한복판에서. 회전율 빠르니 줄 서도 금방.",
    tag: "점심",
    price: "2,000~3,500엔",
  },
  {
    image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&q=80",
    title: "리쿠로 오지상 치즈케이크",
    comment: "폭신폭신 수플레 치즈케이크. 갓 구운 타이밍 맞추면 따끈따끈하게.",
    tag: "간식",
    price: "965엔 (홀)",
  },
  {
    image: "https://images.unsplash.com/photo-1509315811345-672d83ef2fbc?w=600&q=80",
    title: "타코야끼 와나카",
    comment: "바삭한 겉면, 크리미한 속. 글리코상 앞에서 먹는 오사카의 맛.",
    tag: "간식",
    price: "500엔",
  },
];

function TiltCard({ children }: { children: React.ReactNode }) {
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    el.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg)";
  }, []);

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: "transform 0.3s ease-out", willChange: "transform" }}
    >
      {children}
    </div>
  );
}

export default function Eat() {
  return (
    <section id="eat" className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="container-custom">
        <ScrollReveal>
          <p
            className="uppercase tracking-widest"
            style={{ fontSize: "11px", color: "var(--text-tertiary)", letterSpacing: "0.2em", marginBottom: "16px" }}
          >
            Eat
          </p>
          <h2
            className="font-light"
            style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "48px" }}
          >
            맛집이라기보다, 그 순간이 맛있었다.
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2" style={{ gap: "20px" }}>
          {meals.map((meal, i) => (
            <ScrollReveal key={meal.title} delay={i * 100} direction={i % 2 === 0 ? "left" : "right"}>
              <TiltCard>
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{ background: "#fff", border: "1px solid var(--border-color)" }}
                >
                  <div style={{ aspectRatio: "3/2", overflow: "hidden" }}>
                    <img
                      src={meal.image}
                      alt={meal.title}
                      className="w-full h-full object-cover transition-transform duration-500"
                      style={{ transform: "scale(1)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      loading="lazy"
                    />
                  </div>
                  <div style={{ padding: "20px" }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: "8px" }}>
                      <h3 className="font-medium" style={{ fontSize: "15px", color: "var(--text-primary)" }}>
                        {meal.title}
                      </h3>
                      <span
                        className="uppercase"
                        style={{ fontSize: "10px", color: "var(--primary)", letterSpacing: "0.1em", padding: "2px 8px", background: "var(--surface)", borderRadius: "100px" }}
                      >
                        {meal.tag}
                      </span>
                    </div>
                    <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.7 }}>
                      {meal.comment}
                    </p>
                    <p style={{ marginTop: "12px", fontSize: "14px", fontWeight: 600, color: "var(--primary)" }}>
                      {meal.price}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
