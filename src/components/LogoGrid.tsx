"use client";

const MAP = [
  ["ce", "cb", "cb", "cm", "cb"],
  ["cm", "ce", "ce", "ce", "cm"],
  ["cb", "ce", "ce", "ce", "ce"],
  ["cm", "ce", "ce", "ce", "ce"],
  ["cd", "ce", "ce", "ce", "ce"],
  ["cm", "ce", "ce", "ce", "cdd"],
  ["ce", "cd", "cm", "cb", "cdd"],
];

const COLORS: Record<string, string> = {
  cb: "#2EDBA5",
  cm: "#22b88c",
  cd: "#1a9170",
  cdd: "#157a5e",
};

export default function LogoGrid({
  size = 10,
  gap = 3,
  animated = true,
  stagger = 0.15,
}: {
  size?: number;
  gap?: number;
  animated?: boolean;
  stagger?: number;
}) {
  let idx = 0;

  return (
    <>
      {animated && (
        <style>{`
          @keyframes glowPulse {
            0%, 100% { filter: brightness(1); transform: scale(1); }
            50% { filter: brightness(1.5); transform: scale(1.08); }
          }
        `}</style>
      )}
      <div
        style={{
          display: "inline-grid",
          gridTemplateColumns: `repeat(5, ${size}px)`,
          gridTemplateRows: `repeat(7, ${size}px)`,
          gap: `${gap}px`,
          flexShrink: 0,
        }}
      >
        {MAP.flat().map((type, i) => {
          const isVisible = type !== "ce";
          const delay = isVisible ? idx++ * stagger : 0;

          return (
            <div
              key={i}
              style={{
                width: size,
                height: size,
                borderRadius: Math.max(2, size * 0.15),
                background: isVisible ? COLORS[type] : undefined,
                visibility: isVisible ? "visible" : "hidden",
                animation: animated && isVisible
                  ? `glowPulse 3.5s ease-in-out ${delay}s infinite`
                  : undefined,
              }}
            />
          );
        })}
      </div>
    </>
  );
}
