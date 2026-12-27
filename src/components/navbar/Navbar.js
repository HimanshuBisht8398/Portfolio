import React, { useState } from 'react'
import { Link } from "react-scroll";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaDownload } from "react-icons/fa";
import {logo} from "../../assets/index"
import { navLinksdata } from '../../constants';

const Navbar = () => {
  const [showMenu, setShowMenu]=useState(false)
  return (
    <div className="w-full h-16 sm:h-20 md:h-24 sticky top-2 sm:top-3 z-50 nav-glass-3d rounded-2xl mx-auto px-4 sm:px-6 md:px-8 flex justify-between items-center font-titleFont mt-2 sm:mt-3 transition-all duration-300">
      <div className="flex items-center">
        <img
          src={logo}
          alt="logo"
          className="h-10 sm:h-12 md:h-14 w-auto drop-shadow-[0_6px_16px_rgba(255,1,79,0.28)] hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div>
        <ul className="hidden mdl:inline-flex items-center gap-2 lg:gap-4">
          {navLinksdata.map(({ _id, title, link }) => (
            <li
              className="text-sm lg:text-base font-medium text-gray-300 tracking-wide cursor-pointer"
              key={_id}
            >
              <Link
                activeClass="active !bg-designColor/15 !border-designColor/40 !shadow-[0_6px_18px_rgba(255,1,79,0.22),inset_0_1px_0_rgba(255,255,255,0.2)]"
                to={link}
                spy={true}
                smooth={true}
                offset={-90}
                duration={500}
                className="inline-block px-3.5 py-2 rounded-xl border border-transparent hover:text-white hover:bg-white/5 hover:border-white/10 hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] active:translate-y-0 transition-all duration-300"
              >
                {title}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <a
              href={`${process.env.PUBLIC_URL}/Himanshu_Bisht_Resume.pdf`}
              download="Himanshu_Bisht_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#ff014f] to-[#b8003c] border border-pink-300/30 shadow-[0_5px_0_#59001d,0_10px_20px_rgba(255,1,79,0.35),inset_0_1px_0_rgba(255,255,255,0.3)] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#59001d,0_14px_26px_rgba(255,1,79,0.5)] active:translate-y-0.5 active:shadow-[0_2px_0_#59001d] transition-all duration-200 whitespace-nowrap"
            >
              <FaDownload className="text-xs" />
              <span>Resume</span>
            </a>
          </li>
        </ul>
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setShowMenu(!showMenu)}
          className="text-xl mdl:hidden bg-gradient-to-br from-[#232734] to-[#14171f] border border-white/10 w-10 h-10 sm:w-11 sm:h-11 inline-flex items-center justify-center rounded-xl text-designColor cursor-pointer shadow-keycap hover:-translate-y-0.5 active:translate-y-0.5 transition-all duration-300"
        >
          <FiMenu />
        </button>
        {showMenu && (
          <>
            <div
              onClick={() => setShowMenu(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 mdl:hidden"
              aria-hidden="true"
            />
            <div className="w-[82%] max-w-xs h-screen overflow-y-auto fixed top-0 left-0 nav-glass-3d rounded-r-3xl p-5 sm:p-6 scrollbar-hide z-50 mdl:hidden">
              <div className="flex flex-col gap-8 py-2 relative">
                <div>
                  <img className="w-28 sm:w-32 drop-shadow-[0_6px_14px_rgba(255,1,79,0.28)]" src={logo} alt="logo" />
                </div>
                <ul className="flex flex-col gap-3">
                  {navLinksdata.map((item) => (
                    <li
                      key={item._id}
                      className="text-base font-medium text-gray-300 tracking-wide cursor-pointer"
                    >
                      <Link
                        onClick={() => setShowMenu(false)}
                        activeClass="active !bg-designColor/15 !border-designColor/40"
                        to={item.link}
                        spy={true}
                        smooth={true}
                        offset={-80}
                        duration={500}
                        className="block px-4 py-3 rounded-xl border border-white/5 bg-white/[0.03] hover:text-designColor hover:bg-white/[0.07] hover:translate-x-1 transition-all duration-300 shadow-[0_6px_14px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>

                <a
                  href={`${process.env.PUBLIC_URL}/Himanshu_Bisht_Resume.pdf`}
                  download="Himanshu_Bisht_Resume.pdf"
                  onClick={() => setShowMenu(false)}
                  className="inline-flex w-full items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#ff014f] to-[#b8003c] border border-pink-300/30 shadow-[0_5px_0_#59001d,0_12px_24px_rgba(255,1,79,0.35),inset_0_1px_0_rgba(255,255,255,0.3)] active:translate-y-0.5 transition-all duration-200"
                >
                  <FaDownload className="text-xs" />
                  <span>Download Resume</span>
                </a>
                
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setShowMenu(false)}
                  className="absolute top-2 right-0 w-9 h-9 rounded-xl bg-white/5 border border-white/10 inline-flex items-center justify-center text-gray-300 hover:text-designColor duration-300 text-2xl cursor-pointer shadow-keycap"
                >
                  <MdClose />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar
