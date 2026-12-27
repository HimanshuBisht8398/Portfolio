import React, { useRef, useState } from "react";

const Tilt3D = ({
  children,
  className = "",
  maxTilt = 10,
  scale = 1.025,
  perspective = 1100,
  glare = true,
  glareOpacity = 0.16,
  radiusClass = "rounded-2xl",
}) => {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState({
    transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
    transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
  });
  const [glareStyle, setGlareStyle] = useState({
    opacity: 0,
    background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${glareOpacity}), transparent 62%)`,
  });

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateY = ((x - midX) / midX) * maxTilt;
    const rotateX = -((y - midY) / midY) * maxTilt;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      setTransformStyle({
        transform: `perspective(${perspective}px) rotateX(${rotateX.toFixed(
          2
        )}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
        transition: "transform 0.12s ease-out",
      });
      if (glare) {
        setGlareStyle({
          opacity: 1,
          background: `radial-gradient(circle at ${glareX.toFixed(1)}% ${glareY.toFixed(
            1
          )}%, rgba(255, 255, 255, ${glareOpacity}), rgba(255, 1, 79, 0.08) 34%, transparent 65%)`,
        });
      }
    });
  };

  const handleMouseLeave = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    setTransformStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
    });
    if (glare) {
      setGlareStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...transformStyle,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className={`relative ${className}`}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          style={glareStyle}
          className={`pointer-events-none absolute inset-0 ${radiusClass} transition-opacity duration-300 z-20`}
        />
      )}
    </div>
  );
};

export default Tilt3D;
