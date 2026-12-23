import React from 'react'
import LeftBanner from './LeftBanner';
import RightBanner from './RightBanner';
const Banner = () => {
  return (
    <section
      id="home"
      className="w-full pt-14 md:pt-20 pb-20 flex flex-col gap-14 xl:gap-6 lgl:flex-row items-center section-divider-3d font-titleFont"
    >
      <LeftBanner />
     <RightBanner />
    </section>
  );
}

export default Banner
