import React from 'react'
import { motion } from 'framer-motion';

const SkillBar = ({ label, percent, widthClass, delay = 0.25 }) => (
  <div className="overflow-hidden pt-2">
    <div className="flex justify-between items-center mb-2">
      <p className="text-sm uppercase font-semibold tracking-wider text-gray-200">{label}</p>
      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-designColor shadow-[0_4px_10px_rgba(0,0,0,0.45)]">
        {percent}
      </span>
    </div>
    <span className="w-full h-3.5 bgOpacity rounded-full inline-flex p-[2px] border border-white/5 overflow-hidden">
      <motion.span
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`${widthClass} h-full rounded-full relative overflow-hidden bg-gradient-to-r from-accentCyan via-accentViolet to-designColor shadow-[0_0_16px_rgba(255,1,79,0.5),inset_0_1px_1px_rgba(255,255,255,0.45)]`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer"
        />
      </motion.span>
    </span>
  </div>
);

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
      className="w-full surface-3d rounded-3xl p-5 sm:p-8 lgl:p-12 mt-8 sm:mt-10 flex flex-col lgl:flex-row gap-8 sm:gap-10 lgl:gap-16 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
      <div className="w-full lgl:w-1/2">
        <div className="pb-8 font-titleFont flex flex-col gap-3">
          <p className="text-xs sm:text-sm text-designColor tracking-[4px] uppercase font-semibold">
            Skill Set
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-3d-hero">Development Skills</h2>
        </div>
        <div className="w-full flex flex-col gap-6">
          <SkillBar label="Node JS" percent="100%" widthClass="w-full" delay={0.15} />
          <SkillBar label="Express JS" percent="90%" widthClass="w-[90%]" delay={0.22} />
          <SkillBar label="Mongo DB" percent="85%" widthClass="w-[85%]" delay={0.29} />
          <SkillBar label="MySQL" percent="90%" widthClass="w-[90%]" delay={0.36} />
          <SkillBar label="Material UI" percent="95%" widthClass="w-[95%]" delay={0.43} />
          <SkillBar label="Next Js" percent="95%" widthClass="w-[95%]" delay={0.43} />
          <SkillBar label="Docker" percent="95%" widthClass="w-[95%]" delay={0.43} />
        </div>
      </div>

      <div className="w-full lgl:w-1/2 lgl:pt-[88px]">
        <div className="flex flex-col gap-6">
          <SkillBar label="React JS" percent="100%" widthClass="w-full" delay={0.2} />
          <SkillBar label="HTML 5" percent="95%" widthClass="w-[95%]" delay={0.27} />
          <SkillBar label="CSS3" percent="80%" widthClass="w-[80%]" delay={0.34} />
          <SkillBar label="JAVASCRIPT" percent="75%" widthClass="w-[75%]" delay={0.41} />
          <SkillBar label="SOFTWARE" percent="90%" widthClass="w-[90%]" delay={0.48} />
          <SkillBar label="Nest Js" percent="95%" widthClass="w-[95%]" delay={0.43} />
          <SkillBar label="Payment GateWay Integration" percent="95%" widthClass="w-[95%]" delay={0.43} />
        </div>
      </div>
    </motion.div>
  );
}

export default Skills
