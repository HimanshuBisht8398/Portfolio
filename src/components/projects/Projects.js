import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaUsersCog,
  FaChartLine,
  FaBuilding,
  FaCogs,
  FaNotesMedical,
  FaGlobeAsia,
} from "react-icons/fa";
import Title from '../layouts/Title'
import { projectOne, projectTwo, projectThree } from "../../assets/index";
import { chatting, Ecomm, Insta, Extention, Recipe, Youtube } from '../../assets/index'
import ProjectsCard from './ProjectsCard';

// Update the `company` field for each project as needed.
// Companies in your Experience section:
// - "Elite Mindz Pvt Ltd."
// - "Freelancer / Self-Employed"
// - "AAPNA INFOTECH Pvt. Ltd."
const professionalProjects = [
  {
    title: "employee tracking system",
    // des: "employee tracking system",
    company: "AAPNA INFOTECH Pvt Ltd.",
    icon: <FaUsersCog />,
    indexLabel: "01",
    accentClass: "from-designColor/25 via-accentViolet/15 to-[#14171f]",
  },
  {
    title: "Data analytic tool diy",
    // des: "Data analytic tool diy",
    company: "AAPNA INFOTECH Pvt Ltd.",
    icon: <FaChartLine />,
    indexLabel: "02",
    accentClass: "from-accentCyan/20 via-blue-600/15 to-[#14171f]",
  },
  {
    title: "HRMS erp",
    // des: "HRMS erp",
    company: "Elite Mindz Pvt Ltd.",
    icon: <FaBuilding />,
    indexLabel: "03",
    accentClass: "from-accentViolet/25 via-designColor/15 to-[#14171f]",
  },
  {
    title: "KPIT sparkle ERp",
    // des: "KPIT sparkle ERp",
    company: "Elite Mindz Pvt Ltd.",
    icon: <FaCogs />,
    indexLabel: "04",
    accentClass: "from-amber-500/20 via-designColor/15 to-[#14171f]",
  },
  {
    title: "EHR system",
    // des: "EHR system",
    company: "Nivaan health care",
    icon: <FaNotesMedical />,
    indexLabel: "05",
    accentClass: "from-emerald-500/20 via-accentCyan/15 to-[#14171f]",
  },
  {
    title: "DUBAI zone configration startup form & procedures",
    // des: "DUBAI zone configration startup form & procedures",
    company: "ONOV8 (Omni Innovations)",
    icon: <FaGlobeAsia />,
    indexLabel: "06",
    accentClass: "from-accentCyan/20 via-accentViolet/20 to-[#14171f]",
  },
];

const Projects = () => {
  const [professionalTab, setProfessionalTab] = useState(true);
  const [personalTab, setPersonalTab] = useState(false);

  return (
    <section
      id="projects"
      className="w-full py-20 section-divider-3d"
    >
      <div className="flex justify-center items-center text-center">

        <Title
          title="VISIT MY GITHUB REPO"
          link='https://github.com/himanshu0816?tab=repositories'
          des="My Projects"
        />
      </div>

      {/* 3D Tab Switcher matching Resume section */}
      <div className="perspective-stage mb-12">
        <ul className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          <li
            onClick={() => {
              setProfessionalTab(true);
              setPersonalTab(false);
            }}
            className={`resumeLi ${professionalTab ? "resumeLiActive" : "border-white/10"
              }`}
          >
            Professional Projects
          </li>
          <li
            onClick={() => {
              setProfessionalTab(false);
              setPersonalTab(true);
            }}
            className={`resumeLi ${personalTab ? "resumeLiActive" : "border-white/10"
              }`}
          >
            Personal Projects
          </li>
        </ul>
      </div>

      <AnimatePresence mode="wait">
        {professionalTab && (
          <motion.div
            key="professional"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-10 perspective-stage"
          >
            {professionalProjects.map((project) => (
              <ProjectsCard
                key={project.indexLabel}
                title={project.title}
                des={project.des}
                company={project.company}
                icon={project.icon}
                indexLabel={project.indexLabel}
                accentClass={project.accentClass}
              />
            ))}
          </motion.div>
        )}

        {personalTab && (
          <motion.div
            key="personal"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 xl:gap-10 perspective-stage"
          >
            <ProjectsCard
              title="INSTA BACKEND "
              des="Build Instgram backend using node JS  REST API with MongoDB Database including full authentication and autherization "
              src={Insta}
            />
            <ProjectsCard
              title="E-commerce Website"
              des=" Build E-commerce platform using MVC Frame work in which backend API is made on NodeJS with MongoDB Database and UI on React JS"
              src={Ecomm}
            />
            <ProjectsCard
              title="Chatting App"
              des="Build Real-Time-Chat Application on top of React JS using Material UI and Socket.io library to implement that"
              src={chatting}
            />
            <ProjectsCard
              title="Youtube Clone"
              des=" Build Real-Youtube clone having functionality of like vidoe,comment,search bar and UI like Youtube. "
              src={Youtube}
            />
            <ProjectsCard
              title="RECIPE APP"
              des="Build Recipe app using React JS on the bases of search bar text data is fetched according to the entered text"
              src={Recipe}
            />
            <ProjectsCard
              title="Chrome Extention"
              des="Build a chrome extension of color picker.An extention which can pick any color from any website"
              src={Extention}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects
