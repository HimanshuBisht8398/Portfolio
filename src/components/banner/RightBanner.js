import React from 'react'
import { motion } from "framer-motion";
import { bannerImg } from "../../assets/index";
import Tilt3D from "../ui/Tilt3D";

const RightBanner = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="w-full lgl:w-1/2 flex justify-center items-center relative perspective-stage py-6"
    >
      {/* Ambient volumetric halo behind portrait */}
      <div
        aria-hidden="true"
        className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] lgl:w-[460px] lgl:h-[460px] rounded-full bg-gradient-to-tr from-designColor/25 via-accentViolet/20 to-accentCyan/20 blur-[80px] sm:blur-[90px] animate-pulseGlow"
      />

      {/* Tilted 3D orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[330px] sm:h-[330px] lgl:w-[490px] lgl:h-[490px] rounded-full border border-designColor/30 animate-spin3DSlow"
        style={{
          boxShadow: "0 0 30px rgba(255, 1, 79, 0.18), inset 0 0 24px rgba(255, 1, 79, 0.08)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lgl:w-[410px] lgl:h-[410px] rounded-full border border-dashed border-accentCyan/25"
        style={{ transform: "rotateX(68deg) rotateY(-18deg)" }}
      />

      <Tilt3D
        maxTilt={9}
        scale={1.03}
        glareOpacity={0.14}
        radiusClass="rounded-3xl"
        className="relative flex justify-center items-end preserve-3d"
      >
        {/* 3D Pedestal Base Card */}
        <div
          className="absolute bottom-0 w-[260px] h-[250px] sm:w-[300px] sm:h-[290px] sml:w-[340px] sml:h-[310px] lgl:w-[460px] lgl:h-[470px] rounded-3xl surface-3d overflow-hidden"
          style={{ transform: "translateZ(-20px)" }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,1,79,0.16),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(0,212,255,0.12),transparent_55%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          <div className="absolute inset-x-6 bottom-6 h-px bg-gradient-to-r from-transparent via-designColor/50 to-transparent" />
        </div>

        {/* Floating Portrait Layer */}
        <div
          className="relative w-[240px] h-[350px] sm:w-[290px] sm:h-[420px] sml:w-[320px] sml:h-[460px] lgl:w-[380px] lgl:h-[540px] rounded-3xl overflow-hidden z-10 border border-white/15 shadow-[0_28px_50px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,1,79,0.2),inset_0_1px_1px_rgba(255,255,255,0.25)] animate-floatSlow bg-[#14161c]"
          style={{ transform: "translateZ(42px)" }}
        >
          <img
            className="w-full h-full object-cover object-top"
            src={bannerImg}
            alt="bannerImg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1015]/45 via-transparent to-white/10"
          />
        </div>

        {/* Floor reflection shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[78%] h-8 rounded-full bg-black/80 blur-xl"
        />
      </Tilt3D>
    </motion.div>
  );
}

export default RightBanner
