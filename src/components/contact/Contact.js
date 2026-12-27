import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPaperPlane,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaTag,
  FaCheckCircle,
  FaExclamationTriangle,
  FaExternalLinkAlt,
} from "react-icons/fa";
import Title from "../layouts/Title";
import ContactLeft from "./ContactLeft";
import Tilt3D from "../ui/Tilt3D";

const MAX_MESSAGE_LENGTH = 600;

const Contact = () => {
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [lastMailto, setLastMailto] = useState("");

  // ========== Email Validation start here ==============
  const emailValidation = (value) => {
    return String(value)
      .toLocaleLowerCase()
      .match(/^\w+([-]?\w+)*@\w+([-]?\w+)*(\.\w{2,3})+$/);
  };
  // ========== Email Validation end here ================

  const handleSend = (e) => {
    e.preventDefault();
    if (username.trim() === "") {
      setErrMsg("Username is required!");
      setSuccessMsg("");
    } else if (phoneNumber.trim() === "") {
      setErrMsg("Phone number is required!");
      setSuccessMsg("");
    } else if (email.trim() === "") {
      setErrMsg("Please give your Email!");
      setSuccessMsg("");
    } else if (!emailValidation(email.trim())) {
      setErrMsg("Give a valid Email!");
      setSuccessMsg("");
    } else if (subject.trim() === "") {
      setErrMsg("Plese give your Subject!");
      setSuccessMsg("");
    } else if (message.trim() === "") {
      setErrMsg("Message is required!");
      setSuccessMsg("");
    } else {
      const mailBody = `Name: ${username.trim()}\nPhone: ${phoneNumber.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
      setLastMailto(
        `mailto:himanshubisht831998@gmail.com?subject=${encodeURIComponent(
          subject.trim()
        )}&body=${encodeURIComponent(mailBody)}`
      );
      setSuccessMsg(
        `Thank you dear ${username.trim()}, Your Messages has been sent Successfully!`
      );
      setErrMsg("");
      setUsername("");
      setPhoneNumber("");
      setEmail("");
      setSubject("");
      setMessage("");
    }
  };

  const clearErrorOnType = () => {
    if (errMsg) setErrMsg("");
  };

  return (
    <section id="contact" className="w-full py-20 section-divider-3d">
      <div className="flex justify-center items-center text-center">
        <Title title="CONTACT" des="Contact With Me" />
      </div>

      <div className="w-full grid grid-cols-1 lgl:grid-cols-12 gap-8 items-stretch perspective-stage">
        {/* Left: Interactive 3D Profile & Direct Contact Card */}
        <div className="lgl:col-span-5">
          <ContactLeft />
        </div>

        {/* Right: Interactive 3D Contact Form */}
        <div className="lgl:col-span-7">
          <Tilt3D
            maxTilt={4}
            scale={1.01}
            glareOpacity={0.08}
            radiusClass="rounded-3xl"
            className="w-full h-full"
          >
            <div className="w-full h-full surface-3d surface-3d-hover rounded-3xl p-4 sm:p-6 md:p-8 lgl:p-10 relative overflow-hidden flex flex-col justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-accentCyan/10 blur-3xl"
              />

              <form
                onSubmit={handleSend}
                noValidate
                className="w-full flex flex-col gap-5 sm:gap-6 relative z-10"
              >
                <AnimatePresence mode="wait">
                  {errMsg && (
                    <motion.div
                      key="err"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      role="alert"
                      className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-red-500/10 border border-red-400/35 text-red-300 text-sm sm:text-base shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
                    >
                      <FaExclamationTriangle className="shrink-0 text-red-400" />
                      <span>{errMsg}</span>
                    </motion.div>
                  )}

                  {successMsg && (
                    <motion.div
                      key="ok"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      role="status"
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-400/35 text-emerald-300 text-sm sm:text-base shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
                    >
                      <div className="flex items-center gap-3">
                        <FaCheckCircle className="shrink-0 text-emerald-400 text-lg" />
                        <span>{successMsg}</span>
                      </div>
                      {lastMailto && (
                        <a
                          href={lastMailto}
                          className="inline-flex items-center gap-2 shrink-0 px-3.5 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/30 transition-colors text-xs sm:text-sm font-medium"
                        >
                          <span>Email App</span>
                          <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-username"
                      className="text-xs font-semibold text-gray-300 uppercase tracking-[0.18em]"
                    >
                      Your name
                    </label>
                    <div className="relative">
                      <FaUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
                      <input
                        id="contact-username"
                        onChange={(e) => {
                          setUsername(e.target.value);
                          clearErrorOnType();
                        }}
                        value={username}
                        placeholder="John Doe"
                        className={`${
                          errMsg === "Username is required!"
                            ? "!border-designColor !shadow-[0_0_0_3px_rgba(255,1,79,0.2)]"
                            : ""
                        } contactInput pl-11 focus:border-designColor focus:shadow-[0_0_0_3px_rgba(255,1,79,0.18),inset_0_3px_8px_rgba(0,0,0,0.65)]`}
                        type="text"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-phone"
                      className="text-xs font-semibold text-gray-300 uppercase tracking-[0.18em]"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <FaPhoneAlt className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
                      <input
                        id="contact-phone"
                        onChange={(e) => {
                          setPhoneNumber(e.target.value);
                          clearErrorOnType();
                        }}
                        value={phoneNumber}
                        placeholder="+91 XXXXX XXXXX"
                        className={`${
                          errMsg === "Phone number is required!"
                            ? "!border-designColor !shadow-[0_0_0_3px_rgba(255,1,79,0.2)]"
                            : ""
                        } contactInput pl-11 focus:border-designColor focus:shadow-[0_0_0_3px_rgba(255,1,79,0.18),inset_0_3px_8px_rgba(0,0,0,0.65)]`}
                        type="tel"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold text-gray-300 uppercase tracking-[0.18em]"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <FaEnvelope className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
                    <input
                      id="contact-email"
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearErrorOnType();
                      }}
                      value={email}
                      placeholder="you@example.com"
                      className={`${
                        errMsg === "Please give your Email!" ||
                        errMsg === "Give a valid Email!"
                          ? "!border-designColor !shadow-[0_0_0_3px_rgba(255,1,79,0.2)]"
                          : ""
                      } contactInput pl-11 focus:border-designColor focus:shadow-[0_0_0_3px_rgba(255,1,79,0.18),inset_0_3px_8px_rgba(0,0,0,0.65)]`}
                      type="email"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-semibold text-gray-300 uppercase tracking-[0.18em]"
                  >
                    Subject
                  </label>
                  <div className="relative">
                    <FaTag className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
                    <input
                      id="contact-subject"
                      onChange={(e) => {
                        setSubject(e.target.value);
                        clearErrorOnType();
                      }}
                      value={subject}
                      placeholder="Project inquiry"
                      className={`${
                        errMsg === "Plese give your Subject!"
                          ? "!border-designColor !shadow-[0_0_0_3px_rgba(255,1,79,0.2)]"
                          : ""
                      } contactInput pl-11 focus:border-designColor focus:shadow-[0_0_0_3px_rgba(255,1,79,0.18),inset_0_3px_8px_rgba(0,0,0,0.65)]`}
                      type="text"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-semibold text-gray-300 uppercase tracking-[0.18em]"
                    >
                      Message
                    </label>
                    <span className="text-[11px] text-gray-500">
                      {message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    onChange={(e) => {
                      setMessage(e.target.value.slice(0, MAX_MESSAGE_LENGTH));
                      clearErrorOnType();
                    }}
                    value={message}
                    placeholder="Tell me about your project..."
                    className={`${
                      errMsg === "Message is required!"
                        ? "!border-designColor !shadow-[0_0_0_3px_rgba(255,1,79,0.2)]"
                        : ""
                    } contactTextArea py-3 focus:border-designColor focus:shadow-[0_0_0_3px_rgba(255,1,79,0.18),inset_0_3px_8px_rgba(0,0,0,0.65)]`}
                    cols="30"
                    rows="6"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full h-14 mt-1 rounded-2xl text-sm sm:text-base font-bold text-white tracking-[0.16em] uppercase inline-flex items-center justify-center gap-3 cursor-pointer bg-gradient-to-r from-[#ff014f] via-[#e00046] to-[#b8003c] border border-pink-300/30 shadow-[0_8px_0_#59001d,0_18px_36px_-6px_rgba(255,1,79,0.5),inset_0_1px_1px_rgba(255,255,255,0.35)] hover:-translate-y-1 hover:shadow-[0_11px_0_#59001d,0_24px_44px_-6px_rgba(255,1,79,0.65),inset_0_1px_1px_rgba(255,255,255,0.45)] active:translate-y-1 active:shadow-[0_3px_0_#59001d,0_8px_16px_-4px_rgba(255,1,79,0.4)] transition-all duration-200"
                >
                  <span>Send Message</span>
                  <FaPaperPlane className="text-sm" />
                </button>
              </form>
            </div>
          </Tilt3D>
        </div>
      </div>
    </section>
  );
};

export default Contact;
