import React from 'react'

const Title = ({title, des,link}) => {
  return (
    <div className="flex flex-col gap-3 font-titleFont mb-14">
      <div className="inline-flex flex-col gap-1.5">
        <h3 className="text-xs sm:text-sm uppercase font-semibold text-designColor tracking-[0.22em] drop-shadow-[0_2px_10px_rgba(255,1,79,0.45)]">
         {title}
        </h3>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="text-sm lowercase font-light text-accentCyan/80 hover:text-accentCyan tracking-wide transition-colors duration-300"
          >
            {link}
          </a>
        )}
      </div>
      <h1 className="text-3xl sm:text-4xl md:text-5xl text-white font-extrabold capitalize text-3d-hero">
        {des}
      </h1>
    </div>
  );
}

export default Title
