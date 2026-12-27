import React from 'react'
import Tilt3D from "../ui/Tilt3D";

const ResumeCard = ({title,subTitle,result,des}) => {
  return (
    <div className="w-full group flex items-stretch">
      {/* 3D timeline connector & glowing node */}
      <div className="w-5 sm:w-8 md:w-10 shrink-0 relative flex items-start pt-10 sm:pt-14">
        <div className="w-full h-[4px] bg-white/10 rounded-full relative">
          <span className="absolute w-4 h-4 sm:w-5 sm:h-5 rounded-full -top-[6px] sm:-top-2 -left-[10px] sm:-left-[13px] flex justify-center items-center bg-[#12141a] border border-white/15 shadow-[0_0_12px_rgba(0,0,0,0.8)]">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-gray-500 inline-flex group-hover:bg-designColor group-hover:shadow-[0_0_12px_#ff014f] transition-all duration-300"></span>
          </span>
        </div>
      </div>
      <div className="w-full min-w-0 perspective-stage">
        <Tilt3D
          maxTilt={5}
          scale={1.012}
          glareOpacity={0.1}
          radiusClass="rounded-2xl"
          className="w-full"
        >
          <div className="w-full surface-3d surface-3d-hover rounded-2xl p-4 sm:p-6 lgl:px-10 lgl:py-8 flex flex-col justify-center gap-4 sm:gap-5 preserve-3d relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:via-designColor/70 transition-colors duration-300"
            />
            <div className="flex flex-col lgl:flex-row justify-between gap-3 sm:gap-4 lgl:gap-0 lgl:items-center">
              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-100 group-hover:text-white duration-300 text-3d-hero break-words">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm mt-1.5 sm:mt-2 text-gray-400 group-hover:text-gray-200 duration-300 break-words">
                  {subTitle}
                </p>
              </div>
              {result && (
                <div className="w-fit">
                  <p className="px-3.5 py-1.5 sm:px-4 sm:py-2 text-designColor bg-[#14171f] border border-designColor/30 rounded-xl flex justify-center items-center shadow-[0_6px_14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] text-xs sm:text-sm font-semibold whitespace-nowrap">
                    {result}
                  </p>
                </div>
              )}
            </div>
            <div className="text-sm md:text-base font-normal leading-relaxed text-gray-300/90 group-hover:text-gray-100 duration-300 break-words">
              {des}
            </div>
          </div>
        </Tilt3D>
      </div>
    </div>
  );
}

export default ResumeCard
