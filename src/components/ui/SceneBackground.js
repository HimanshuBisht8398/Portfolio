import React from "react";

const SceneBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Top 3D receding grid plane */}
      <div className="absolute inset-x-0 top-0 h-[720px] opacity-60 overflow-hidden">
        <div className="perspective-grid-plane" />
      </div>

      {/* Volumetric ambient glow orbs */}
      <div className="absolute -top-32 left-1/4 w-[480px] h-[480px] rounded-full bg-designColor/15 blur-[130px] animate-pulseGlow" />
      <div className="absolute top-[38%] -right-32 w-[460px] h-[460px] rounded-full bg-accentCyan/10 blur-[140px] animate-floatReverse" />
      <div className="absolute top-[68%] -left-24 w-[420px] h-[420px] rounded-full bg-accentViolet/12 blur-[130px] animate-floatSlow" />

      {/* Floating 3D wireframe cube (right upper) */}
      <div className="hidden lgl:block absolute top-40 right-[8%] w-20 h-20 perspective-stage opacity-45">
        <div className="cube-3d w-20 h-20 animate-cubeFloat">
          <div className="cube-face" style={{ transform: "translateZ(40px)" }} />
          <div className="cube-face" style={{ transform: "rotateY(180deg) translateZ(40px)" }} />
          <div className="cube-face" style={{ transform: "rotateY(90deg) translateZ(40px)" }} />
          <div className="cube-face" style={{ transform: "rotateY(-90deg) translateZ(40px)" }} />
          <div className="cube-face" style={{ transform: "rotateX(90deg) translateZ(40px)" }} />
          <div className="cube-face" style={{ transform: "rotateX(-90deg) translateZ(40px)" }} />
        </div>
      </div>

      {/* Floating 3D tilted orbital ring (left mid) */}
      <div className="hidden lgl:block absolute top-[58%] left-[4%] w-36 h-36 perspective-stage opacity-35">
        <div
          className="w-full h-full rounded-full border border-designColor/40 animate-spin3DSlow"
          style={{
            boxShadow: "0 0 24px rgba(255, 1, 79, 0.2), inset 0 0 18px rgba(0, 212, 255, 0.14)",
          }}
        />
      </div>

      {/* Floating subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(8,9,13,0.55)_100%)]" />
    </div>
  );
};

export default SceneBackground;
