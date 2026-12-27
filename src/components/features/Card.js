import React from 'react'
import { HiArrowRight } from "react-icons/hi";
import Tilt3D from "../ui/Tilt3D";

const Card = ({title,des,icon}) => {
  return (
    <Tilt3D
      maxTilt={11}
      scale={1.03}
      radiusClass="rounded-2xl"
      className="h-full"
    >
      <div className="w-full px-6 sm:px-9 h-60 sm:h-72 py-8 sm:py-10 rounded-2xl surface-3d surface-3d-hover flex items-center group preserve-3d relative overflow-hidden">
        {/* Top subtle edge glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:via-designColor/70 transition-colors duration-300"
        />
        {/* Ambient corner light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-designColor/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        <div className="w-full h-full flex flex-col justify-center gap-8 preserve-3d">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#272c3a] to-[#14171f] border border-white/10 shadow-[0_10px_22px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:border-designColor/50 group-hover:shadow-[0_14px_28px_rgba(255,1,79,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all duration-300"
            style={{ transform: "translateZ(36px)" }}
          >
            {icon ? (
              <span className="text-3xl text-designColor drop-shadow-[0_4px_12px_rgba(255,1,79,0.5)]">
                {icon}
              </span>
            ) : (
              <span className="w-8 h-6 flex flex-col justify-between">
                <span className="w-full h-[2.5px] rounded-full bg-designColor shadow-[0_0_8px_rgba(255,1,79,0.6)] inline-flex"></span>
                <span className="w-full h-[2.5px] rounded-full bg-designColor shadow-[0_0_8px_rgba(255,1,79,0.6)] inline-flex"></span>
                <span className="w-full h-[2.5px] rounded-full bg-designColor shadow-[0_0_8px_rgba(255,1,79,0.6)] inline-flex"></span>
                <span className="w-full h-[2.5px] rounded-full bg-designColor shadow-[0_0_8px_rgba(255,1,79,0.6)] inline-flex"></span>
              </span>
            )}
          </div>
          <div
            className="flex flex-col gap-3"
            style={{ transform: "translateZ(22px)" }}
          >
            <h2 className="text-xl md:text-2xl font-titleFont font-bold text-gray-100 group-hover:text-white transition-colors duration-300 text-3d-hero">
              {title}
            </h2>
            {des && <p className="text-sm text-gray-300 leading-relaxed">{des}</p>}
          </div>
        </div>
      </div>
    </Tilt3D>
  );
}

export default Card
