import React from 'react'
import { BsGithub } from "react-icons/bs";
import { FaGlobe } from "react-icons/fa";
import Tilt3D from "../ui/Tilt3D";

const ProjectsCard = ({ title, des, src }) => {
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

        {/* 3D recessed image stage */}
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

        <div
          className="w-full mt-6 flex flex-col gap-3 flex-1"
          style={{ transform: "translateZ(18px)" }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base uppercase tracking-wider text-designColor font-semibold drop-shadow-[0_2px_10px_rgba(255,1,79,0.4)]">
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
          <p className="text-sm text-gray-300/90 leading-relaxed tracking-wide group-hover:text-gray-100 transition-colors duration-300">
            {des}
          </p>
        </div>
      </div>
    </Tilt3D>
  );
}

export default ProjectsCard
