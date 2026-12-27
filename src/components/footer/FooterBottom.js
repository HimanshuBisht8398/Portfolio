import React from 'react'
// import { Container } from 'react-bootstrap';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { FaInstagram } from "fontawsome/free-brand-svg-icons";
// import {FaLinkedin,FaInstagram,FaTwitter} from 'react-icons/fa'
const FooterBottom = () => {
  return (
    <div className="w-full py-10">
      <div className="mx-auto w-fit px-6 py-3 rounded-2xl bg-white/[0.03] border border-white/10 shadow-[0_12px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md">
        <p className="text-center text-gray-400 text-sm sm:text-base">
          {/* <a href='linkedin.com/in/himanshu-bisht-b51943166'>
          
        <FaLinkedin className='icons linkdin'/>
        </a>
        <FaInstagram/>
        <FaTwitter/> */}
          © 2023. All rights reserved by Himanshu Bisht
        </p>
      </div>
    </div>
  );
}    

export default FooterBottom
