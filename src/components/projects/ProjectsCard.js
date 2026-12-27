import React from 'react'
import { BsGithub } from "react-icons/bs";
import { FaGlobe, FaBriefcase } from "react-icons/fa";
import Tilt3D from "../ui/Tilt3D";

const ProjectsCard = ({
  title,
  des,
  src,
  icon,
  indexLabel,
  company,
  accentClass = "from-designColor/25 via-accentViolet/15 to-accentCyan/15",
}) => {
  return (
    <Tilt3D
      maxTilt={9}
      scale={1.025}
      radiusClass="rounded-2xl"
      className="h-full"
    >
      <div className="w-full h-full p-5 xl:p-7 rounded-2xl surface-3d surface-3d-hover flex flex-col group preserve-3d relative overflow-hidden">
        {/* Top specular highlight */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:via-designColor/70 transition-colors duration-300"
        />

        {/* 3D recessed image or icon stage */}
        {src ? (
          <div
            className="w-full h-56 overflow-hidden rounded-xl border border-white/10 shadow-[0_14px_28px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)] relative bg-[#0f1116]"
            style={{ transform: "translateZ(26px)" }}
          >
            <img
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
              src={src}
              alt={title}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/5 opacity-70 group-hover:opacity-40 transition-opacity duration-300"
            />
          </div>
        ) : (
          <div
            className={`w-full h-44 overflow-hidden rounded-xl border border-white/10 shadow-[0_14px_28px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)] relative bg-gradient-to-br ${accentClass} flex items-center justify-center`}
            style={{ transform: "translateZ(26px)" }}
          >
            {/* Subtle perspective grid overlay inside stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            {indexLabel && (
              <span className="absolute top-3.5 right-4 text-xs font-bold tracking-[0.2em] text-white/60 bg-black/35 border border-white/10 px-2.5 py-1 rounded-lg backdrop-blur-sm">
                {indexLabel}
              </span>
            )}
            <div className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#272c3a]/95 to-[#14171f]/95 border border-white/15 shadow-[0_14px_30px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.22)] group-hover:scale-110 group-hover:border-designColor/50 group-hover:shadow-[0_18px_36px_rgba(255,1,79,0.3),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300">
              <span className="text-4xl text-designColor drop-shadow-[0_4px_14px_rgba(255,1,79,0.55)]">
                {icon}
              </span>
            </div>
          </div>
        )}

        <div
          className="w-full mt-6 flex flex-col gap-3 flex-1"
          style={{ transform: "translateZ(18px)" }}
        >
          {company && (
            <div className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 shadow-[0_6px_14px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:border-accentCyan/40 transition-colors duration-300">
              <FaBriefcase className="text-[11px] text-accentCyan shrink-0" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-200">
                {company}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base uppercase tracking-wider text-designColor font-semibold drop-shadow-[0_2px_10px_rgba(255,1,79,0.4)] break-words">
              {title}
            </h3>
            {/* <div className="flex gap-2">
              <span className="text-lg w-10 h-10 rounded-full bg-black inline-flex justify-center items-center text-gray-400 hover:text-designColor duration-300 cursor-pointer">
                
                <BsGithub />
              </span>
              <span className="text-lg w-10 h-10 rounded-full bg-black inline-flex justify-center items-center text-gray-400 hover:text-designColor duration-300 cursor-pointer">
                <FaGlobe />
              </span>
            </div> */}
          </div>
          {des && (
            <p className="text-sm text-gray-300/90 leading-relaxed tracking-wide group-hover:text-gray-100 transition-colors duration-300">
              {des}
            </p>
          )}
        </div>
      </div>
    </Tilt3D>
  );
}

export default ProjectsCard
