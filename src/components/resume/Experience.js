import React from "react";
import { motion } from "framer-motion"
import ResumeCard from "./ResumeCard";

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont flex gap-20"
    >
      <div className="w-full">
        <div className="flex flex-wrap items-center gap-4">
          {/* <p className="text-sm text-designColor tracking-[4px]">2010 - 2022</p> */}
          <h2 className="text-3xl md:text-4xl font-bold text-white text-3d-hero">Job Experience</h2>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-[#ff014f]/25 to-accentViolet/20 border border-designColor/40 shadow-[0_6px_16px_rgba(255,1,79,0.22),inset_0_1px_0_rgba(255,255,255,0.18)]">
            <span className="w-2 h-2 rounded-full bg-designColor shadow-[0_0_8px_#ff014f]" />
            Total 4+ Years of Experience
          </span>
        </div>
        <div className="mt-10 w-full border-l-[4px] border-l-white/10 flex flex-col gap-8">
          <ResumeCard
            title=" EZMS v3 — Enterprise Free Zone Management & Licensing Platform"
            subTitle="Onov8 (Omni Innovations ) - sept 2025-present"
            des={
              <div className="flex flex-col gap-3">
                <p>
                  <span className="font-semibold text-gray-100">Project Overview:</span>{" "}
                  A multi-tenant UAE Free Zone management platform that digitizes the complete business licensing lifecycle, including company registration, license applications, document verification, approval workflows, compliance, renewals, and payments.
                </p>
                <p>
                  <span className="font-semibold text-gray-100">Tech Stack:</span>{" "}
                  NestJS, TypeScript, React 18, Webpack Module Federation, MongoDB, Redis, RabbitMQ, BullMQ, OpenSearch, AWS S3, Azure Blob, Docker, Nginx.
                </p>
                <p className="font-medium text-gray-200 mt-1">
                  Key Responsibilities &amp; Achievements:
                </p>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-gray-300/90 group-hover:text-gray-100">
                  <li>Developed and maintained a platform with 10 NestJS microservices and React-based admin and customer portals.</li>
                  <li>Built low-code Form, Workflow, Document, and Email builders to automate application creation, approval processes, and document generation.</li>
                  <li>Implemented secure data handling using AES-256-GCM, RSA-OAEP, MongoDB CSFLE, RBAC, and PII masking.</li>
                  <li>Developed micro-frontend architecture using Webpack Module Federation for reusable components and shared authentication.</li>
                  <li>Implemented asynchronous processing and background jobs using RabbitMQ, BullMQ, and Redis.</li>
                  <li>Integrated OpenSearch, AWS S3, and Azure Blob Storage for enterprise search and document management.</li>
                  <li>Integrated third-party services including DocuSign, World-Check AML, HyperVerge KYC, UAE Pass SSO, payment gateways, and blockchain-based document verification.</li>
                </ul>
              </div>
            }
          />
          <ResumeCard
            title="Software Developer Engineer"
            subTitle="Rewind Healthcare Pvt. Ltd. (Nivaan) - (April 2025 - Sept 2025)"
            des={
              <div className="flex flex-col gap-3">
                <p className="font-semibold text-gray-100">
                  Project: EHR System for Healthcare Platform
                </p>
                <p>
                  Contributed to the development and enhancement of a custom Electronic Health Record (EHR) system that tracks the full patient journey—from appointment booking to treatment documentation.
                </p>
                <p className="font-medium text-gray-200 mt-1">
                  Key responsibilities and contributions included:
                </p>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-gray-300/90 group-hover:text-gray-100">
                  <li>Developed prescription PDF generation feature with a fixed header and footer layout.</li>
                  <li>Enhanced patient listing interface for improved UX and UI consistency.</li>
                  <li>Designed and implemented CRP and PRC enhancement modules to streamline clinical workflows.</li>
                  <li>Improved appointment screen functionality by integrating WebSockets for real-time updates.</li>
                  <li>Built and optimized marketing landing pages in Nextjs for targeting acute pain treatments across multiple locations.</li>
                  <li>Worked on Redis for Data caching of master API’s Data &amp; for Rate limiting.</li>
                  <li>Integrated Zoho CRM for efficient data flow and synchronization across systems.</li>
                </ul>
              </div>
            }
          />
          <ResumeCard
            title="Node JS Developer"
            subTitle="Elite Mindz Pvt Ltd.- (15-May-2023 - 28-Feb-2025)"
            result="New Delhi"
            des="Here I working as a Node JS Backend Developer and here I used to make RESTFull API using NodeJS using SQL and NO-SQL DataBases Working on DQS Project"
          />
          <ResumeCard
            title="Freelancer"
            subTitle="Self-Employeed (Nov 2022-April 2023)"
            result="Remote"
            des="Third-Party API INtegration,Payment Gateways, Zod,Role back access to sub-module to ERP, Node JS API performance optimization"
          />
          <ResumeCard
            title="Associate Web Developer"
            subTitle="AAPNA INFOTECH Pvt. Ltd.- (DEC-2021 - OCT-2022)"
            result="Remote"
            des="Here I worked as a MERN Full Stack Web developer where is used to make UI using ReactJS and RESTFull API using NodeJS using SQL and NO-SQL DataBases"
          />
          <ResumeCard
            title="MERN Stack INTERNSHIP"
            subTitle="E-School (3 Months)"
            result="Bareilly"
            des="Here I learn basic concept of JavaScript on top of that I learn differrent frameworks and Libraries of javascript like ReactJS and NodeJS . ON top of these Back-end and Front Framework I made 5-5 projects of back-end(NODEJS) and front-end(REACTJS)"
          />
          <ResumeCard
            title="Web-Developer-Intern"
            subTitle="SSDN Technologies ,Gurugram - (2 Months)"
            result="Gurugram"
            des="Here I Learn making UI using HTML5 ,CSS3 ,JavaScript,BootStrap4"
          />
        </div>
      </div>
      {/* <div>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2001 - 2020</p>
          <h2 className="text-4xl font-bold">Trainer Experience</h2>
        </div>
        <div className="mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Gym Instructor"
            subTitle="Rainbow Gym Center (2015 - 2020)"
            result="DHAKA"
            des="The training provided by universities in order to prepare people to work in various sectors of the economy or areas of culture."
          />
          <ResumeCard
            title="Web Developer and Instructor"
            subTitle="SuperKing College (2010 - 2014)"
            result="CANADA"
            des="Higher education is tertiary education leading to award of an academic degree. Higher education, also called post-secondary education."
          />
          <ResumeCard
            title="School Teacher"
            subTitle="Kingstar Secondary School (2001 - 2010)"
            result="NEVADA"
            des="Secondary education or post-primary education covers two phases on the International Standard Classification of Education scale."
          />
        </div>
      </div> */}
    </motion.div>
  );
};

export default Experience;
