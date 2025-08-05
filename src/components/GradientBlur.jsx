import React from "react";

export default function GradientBlur({ position = "top" }) {
  const isTop = position === "top";

  return (
    <div
      className={`absolute ${isTop ? "top-0" : "bottom-0"} left-0 w-full h-48 pointer-events-none z-10`}
      style={{
        background: isTop
          ? "linear-gradient(to bottom, rgba(14,13,17,0.9), transparent)"
          : "linear-gradient(to top, rgba(14,13,17,0.9), transparent)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    />
  );
}
