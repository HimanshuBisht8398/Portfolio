import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { contactImg } from "../../assets/index";
import Tilt3D from "../ui/Tilt3D";

const ContactLeft = () => {
  return (
    <Tilt3D
      maxTilt={5}
      scale={1.015}
      glareOpacity={0.1}
      radiusClass="rounded-3xl"
      className="w-full lgl:w-[95%]"
    >
      <div className="w-full h-full surface-3d surface-3d-hover p-6 sm:p-8 lgl:p-10 rounded-3xl flex flex-col gap-8 justify-center preserve-3d relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
        <div
          className="overflow-hidden rounded-2xl border border-white/10 shadow-[0_18px_36px_rgba(0,0,0,0.7)]"
          style={{ transform: "translateZ(24px)" }}
        >
          <img
            className="w-full h-64 sm:h-72 object-cover hover:scale-105 transition-transform duration-500"
            src={contactImg}
            alt="contactImg"
          />
        </div>
        <div className="flex flex-col gap-4" style={{ transform: "translateZ(18px)" }}>
          <h3 className="text-3xl font-extrabold text-white text-3d-hero">Himanshu Bisht</h3>
          <p className="text-base sm:text-lg font-medium text-designColor tracking-wide">
            MERN Stack Developer
          </p>
          <p className="text-base text-gray-300/90 leading-relaxed tracking-wide">
            Feel Free to tell me about your project without any hesitation your 
            all data will be safe with us. I'll provide you best of best product which will
            stands far beyond your expectations....
            <br></br>
            Please gives us a chance to serve you according to your requirements on time...
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            <p className="text-sm sm:text-base text-gray-400 flex flex-col gap-1 p-4 rounded-2xl bg-white/[0.03] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_20px_rgba(0,0,0,0.45)]">
              <span className="text-xs uppercase tracking-widest text-designColor">Phone:</span>
              <span className="text-lightText break-all">+917466934041</span>
            </p>
            <p className="text-sm sm:text-base text-gray-400 flex flex-col gap-1 p-4 rounded-2xl bg-white/[0.03] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_20px_rgba(0,0,0,0.45)]">
              <span className="text-xs uppercase tracking-widest text-designColor">Email:</span>
              <span className="text-lightText break-all">himanshubisht831998@gmail.com</span>
            </p>
            <p className="text-sm sm:text-base text-gray-400 flex flex-col gap-1 p-4 rounded-2xl bg-white/[0.03] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_20px_rgba(0,0,0,0.45)]">
              <span className="text-xs uppercase tracking-widest text-designColor">Linkedin:</span>
              <span className="text-lightText break-all">linkedin.com/in/himanshu-bisht-b51943166</span>
            </p>
          </div>
        </div>
      </div>
    </Tilt3D>
  );
}

export default ContactLeft
