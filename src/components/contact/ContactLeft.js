import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedinIn,
  FaCheck,
  FaCopy,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { contact3d } from "../../assets/index";
import Tilt3D from "../ui/Tilt3D";

const contactItems = [
  {
    id: "phone",
    label: "Phone",
    value: "+917466934041",
    copyValue: "+917466934041",
    href: "tel:+917466934041",
    icon: FaPhoneAlt,
    accent: "text-emerald-400",
    glow: "group-hover/item:border-emerald-400/40 group-hover/item:shadow-[0_12px_24px_rgba(16,185,129,0.2)]",
  },
  {
    id: "email",
    label: "Email",
    value: "himanshubisht831998@gmail.com",
    copyValue: "himanshubisht831998@gmail.com",
    href: "mailto:himanshubisht831998@gmail.com",
    icon: FaEnvelope,
    accent: "text-designColor",
    glow: "group-hover/item:border-designColor/45 group-hover/item:shadow-[0_12px_24px_rgba(255,1,79,0.22)]",
  },
  {
    id: "linkedin",
    label: "Linkedin",
    value: "linkedin.com/in/himanshu-bisht-b51943166",
    copyValue: "https://www.linkedin.com/in/himanshu-bisht-b51943166",
    href: "https://www.linkedin.com/in/himanshu-bisht-b51943166",
    icon: FaLinkedinIn,
    accent: "text-accentCyan",
    glow: "group-hover/item:border-accentCyan/45 group-hover/item:shadow-[0_12px_24px_rgba(0,212,255,0.2)]",
    external: true,
  },
];

const ContactLeft = ({ imageSrc = contact3d }) => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <Tilt3D
      maxTilt={7}
      scale={1.015}
      glareOpacity={0.12}
      radiusClass="rounded-3xl"
      className="w-full h-full"
    >
      <div className="w-full h-full surface-3d surface-3d-hover p-4 sm:p-6 md:p-8 rounded-3xl flex flex-col gap-6 sm:gap-7 justify-between preserve-3d relative overflow-hidden">
        {/* Top specular rim highlight */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
        {/* Ambient corner light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-designColor/15 blur-3xl"
        />

        {/* Floating 3D Image Frame */}
        <div
          className="relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_22px_44px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.2)] group bg-[#0e1015]"
          style={{ transform: "translateZ(28px)" }}
        >
          <img
            className="w-full h-60 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
            src={imageSrc}
            alt="3D developer workspace contact illustration"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101218]/75 via-transparent to-white/10"
          />
        </div>

        {/* Profile & Bio */}
        <div
          className="flex flex-col gap-3"
          style={{ transform: "translateZ(20px)" }}
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white text-3d-hero">
            Himanshu Bisht
          </h3>
          <p className="text-sm sm:text-base font-semibold text-designColor tracking-wide uppercase">
            MERN Stack Developer
          </p>
          <p className="text-sm sm:text-base text-gray-300/90 leading-relaxed tracking-wide mt-1">
            Feel Free to tell me about your project without any hesitation your
            all data will be safe with us. I'll provide you best of best product
            which will stands far beyond your expectations....
            <br />
            Please gives us a chance to serve you according to your requirements
            on time...
          </p>
        </div>

        {/* Interactive Contact Tiles */}
        <div
          className="flex flex-col gap-3.5"
          style={{ transform: "translateZ(24px)" }}
        >
          {contactItems.map((item) => {
            const Icon = item.icon;
            const isCopied = copiedId === item.id;
            return (
              <div
                key={item.id}
                className={`group/item flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.015] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_12px_24px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 ${item.glow}`}
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <span
                    className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#272c3a] to-[#14171f] border border-white/10 shadow-[0_6px_14px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)] ${item.accent}`}
                  >
                    <Icon className="text-base" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      {item.label}:
                    </span>
                    <span className="block text-sm text-lightText group-hover/item:text-white transition-colors truncate">
                      {item.value}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.copyValue)}
                    title={`Copy ${item.label}`}
                    aria-label={`Copy ${item.label}`}
                    className={`w-9 h-9 rounded-xl inline-flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                      isCopied
                        ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                        : "bg-white/[0.04] border-white/10 text-gray-400 hover:text-white hover:border-white/25 hover:bg-white/[0.08]"
                    }`}
                  >
                    {isCopied ? (
                      <FaCheck className="text-xs" />
                    ) : (
                      <FaCopy className="text-xs" />
                    )}
                  </button>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    title={`Open ${item.label}`}
                    aria-label={`Open ${item.label}`}
                    className="w-9 h-9 rounded-xl inline-flex items-center justify-center bg-white/[0.04] border border-white/10 text-gray-400 hover:text-designColor hover:border-designColor/40 hover:bg-designColor/10 transition-all duration-300"
                  >
                    <FaExternalLinkAlt className="text-[11px]" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Tilt3D>
  );
};

export default ContactLeft;
