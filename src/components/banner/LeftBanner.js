import React from 'react'
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaReact, FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { SiMongodb, SiExpress, SiNodedotjs,SiHtml5,SiCss3,SiBootstrap,SiMysql} from "react-icons/si";

const LeftBanner = () => {
    const [text] = useTypewriter({
      words: ["Professional Web Developer.", "Full Stack Developer.", "UI Designer."],
      loop: true,
      typeSpeed: 20,
      deleteSpeed: 10,
      delaySpeed: 2000,
    });
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="w-full lgl:w-1/2 flex flex-col gap-8 sm:gap-12 lgl:gap-16"
    >
      <div className="flex flex-col gap-5">
        <div className="inline-flex w-fit items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 shadow-[0_8px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-designColor shadow-[0_0_10px_#ff014f]" />
          <h4 className="text-xs sm:text-sm font-medium tracking-[0.22em] text-gray-200">WELCOME TO MY PORTFOLIO</h4>
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight text-3d-hero">
          Hi, I'm <span className="text-3d-accent capitalize">Himanshu </span>
        </h1>
        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-gray-100 min-h-[2.6rem] sm:min-h-[3.2rem] text-3d-hero">
          A <span>{text}</span>
          <Cursor
            cursorBlinking="false"
            cursorStyle="|"
            cursorColor="#ff014f"
          />
        </h2>
        <p className="text-base font-bodyFont leading-7 tracking-wide text-gray-300/90 max-w-xl">
          I'm MERN Stack Web Developer , I made UI of Websites Using ReactJS
          and making RESTFull API using Node JS by using SQL and NO-SQL Databases.
        </p>

        {/* 3D Resume Download & View CTA */}
        <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
          <a
            href={`${process.env.PUBLIC_URL}/Himanshu_Bisht_Resume.pdf`}
            download="Himanshu_Bisht_Resume.pdf"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-white tracking-wide bg-gradient-to-r from-[#ff014f] via-[#e00046] to-[#b8003c] border border-pink-300/30 shadow-[0_7px_0_#59001d,0_16px_32px_-6px_rgba(255,1,79,0.48),inset_0_1px_1px_rgba(255,255,255,0.35)] hover:-translate-y-1 hover:shadow-[0_10px_0_#59001d,0_22px_40px_-6px_rgba(255,1,79,0.62)] active:translate-y-0.5 active:shadow-[0_2px_0_#59001d] transition-all duration-200"
          >
            <FaDownload className="text-sm" />
            <span>Download Resume</span>
          </a>
          <a
            href={`${process.env.PUBLIC_URL}/Himanshu_Bisht_Resume.pdf`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm sm:text-base font-semibold text-gray-200 bg-gradient-to-br from-[#242936] to-[#171a22] border border-white/10 shadow-[0_6px_0_#0b0d12,0_14px_24px_-6px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.18)] hover:-translate-y-1 hover:text-white hover:border-accentCyan/45 hover:shadow-[0_9px_0_#0b0d12,0_18px_28px_-6px_rgba(0,212,255,0.22)] active:translate-y-0.5 active:shadow-[0_2px_0_#0b0d12] transition-all duration-200"
          >
            <span>View PDF</span>
            <FaExternalLinkAlt className="text-xs text-accentCyan" />
          </a>
        </div>
      </div>
      <div className="flex flex-col xl:flex-row gap-6 lgl:gap-0 justify-between">
        {/* <div>
          <h2 className="text-base uppercase font-titleFont mb-4">
            Find me in
          </h2>
          <div className="flex gap-4">
            
          <span className="bannerIcon">
          <a href='linkedin.com/in/himanshu-bisht-b51943166'>
                <FaLinkedinIn />
          </a>
            </span>
            
            <span className="bannerIcon">
              <FaTwitter />
            </span>
            <span className="bannerIcon">
              <FaFacebookF />
            </span>
            
          
          </div>
        </div> */}
        <div>
          <h2 className="text-xs sm:text-sm uppercase font-titleFont tracking-[0.2em] text-gray-400 mb-5">
            BEST SKILL ON
          </h2>
          <div className="flex flex-wrap gap-3.5 sm:gap-4 perspective-stage">
            <span className="bannerIcon">
              <SiMongodb />
            </span>
            <span className="bannerIcon">
              <SiExpress />
            </span>
            <span className="bannerIcon">
            <SiNodedotjs/>
            </span>
            <span className="bannerIcon">
              <FaReact />
            </span>
            <span className="bannerIcon">
              <SiHtml5 />
            </span>
            <span className="bannerIcon">
              <SiCss3 />
            </span>
            <span className="bannerIcon">
              <SiBootstrap />
            </span>
            <span className="bannerIcon">
              <SiMysql />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default LeftBanner
