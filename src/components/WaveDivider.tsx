"use client";

interface WaveDividerProps {
  variant?: 1 | 2 | 3;
  color?: string;
  flip?: boolean;
  className?: string;
}

const paths = {
  1: "M0,40 Q150,0 300,30 T600,20 T900,35 T1200,25 L1200,80 L0,80 Z",
  2: "M0,50 C200,10 400,60 600,30 C800,0 1000,50 1200,20 L1200,80 L0,80 Z",
  3: "M0,30 Q300,60 600,25 Q900,0 1200,40 L1200,80 L0,80 Z",
};

export default function WaveDivider({
  variant = 1,
  color = "var(--surface)",
  flip = false,
  className = "",
}: WaveDividerProps) {
  return (
    <div
      className={className}
      style={{
        lineHeight: 0,
        overflow: "hidden",
        transform: flip ? "scaleY(-1)" : undefined,
        marginTop: flip ? undefined : "-1px",
        marginBottom: flip ? "-1px" : undefined,
      }}
    >
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "48px", display: "block" }}
      >
        <path d={paths[variant]} fill={color} />
      </svg>
    </div>
  );
}
