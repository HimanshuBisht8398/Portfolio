/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        xs: "320px",
        sm: "375px",
        sml: "500px",
        md: "667px",
        mdl: "768px",
        lg: "960px",
        lgl: "1024px",
        xl: "1280px",
      },
      fontFamily: {
        bodyFont: ["Poppins", "sans-serif"],
        titleFont: ["Montserrat", "sans-serif"],
      },
      colors: {
        bodyColor: "#14161c",
        surfaceColor: "#1b1e26",
        surfaceElevated: "#222631",
        lightText: "#c4cfde",
        boxBg: "linear-gradient(145deg, #1b1e26, #242834)",
        designColor: "#ff014f",
        accentCyan: "#00d4ff",
        accentViolet: "#7c3aed",
      },
      boxShadow: {
        shadowOne:
          "0 20px 40px -15px rgba(0, 0, 0, 0.75), 0 8px 16px -8px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        shadow3D:
          "0 24px 48px -12px rgba(0, 0, 0, 0.8), 0 12px 24px -10px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.06), inset 0 1px 1px rgba(255, 255, 255, 0.14), inset 0 -2px 4px rgba(0, 0, 0, 0.4)",
        shadow3DHover:
          "0 34px 64px -14px rgba(0, 0, 0, 0.88), 0 16px 32px -12px rgba(255, 1, 79, 0.28), 0 0 0 1px rgba(255, 1, 79, 0.32), inset 0 1px 1px rgba(255, 255, 255, 0.22), inset 0 -2px 6px rgba(0, 0, 0, 0.45)",
        glowAccent:
          "0 0 28px rgba(255, 1, 79, 0.42), 0 0 60px rgba(255, 1, 79, 0.18)",
        keycap:
          "0 6px 0 #0b0d12, 0 12px 20px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
        keycapHover:
          "0 9px 0 #0b0d12, 0 18px 28px rgba(255, 1, 79, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
        keycapActive:
          "0 2px 0 #0b0d12, 0 5px 10px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotateZ(0deg)" },
          "50%": { transform: "translate3d(0, -18px, 0) rotateZ(3deg)" },
        },
        floatReverse: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotateZ(0deg)" },
          "50%": { transform: "translate3d(0, 14px, 0) rotateZ(-4deg)" },
        },
        spin3DSlow: {
          "0%": { transform: "rotateX(55deg) rotateZ(0deg)" },
          "100%": { transform: "rotateX(55deg) rotateZ(360deg)" },
        },
        cubeFloat: {
          "0%": { transform: "rotateX(22deg) rotateY(0deg) translateY(0px)" },
          "50%": { transform: "rotateX(36deg) rotateY(180deg) translateY(-14px)" },
          "100%": { transform: "rotateX(22deg) rotateY(360deg) translateY(0px)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.06)" },
        },
      },
      animation: {
        floatSlow: "floatSlow 7s ease-in-out infinite",
        floatReverse: "floatReverse 9s ease-in-out infinite",
        spin3DSlow: "spin3DSlow 22s linear infinite",
        cubeFloat: "cubeFloat 18s linear infinite",
        shimmer: "shimmer 2.8s ease-in-out infinite",
        pulseGlow: "pulseGlow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
