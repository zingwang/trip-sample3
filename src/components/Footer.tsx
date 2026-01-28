"use client";

export default function Footer() {
  return (
    <footer style={{ padding: "40px 0", background: "var(--foreground)" }}>
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-center justify-between" style={{ gap: "16px" }}>
          <p style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
            Osaka, Eat & Walk &mdash; A Personal Travel Log
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
            &copy; 2024. All memories reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
