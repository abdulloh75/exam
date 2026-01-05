import React from 'react';
import banner from '../../assets/banner.png'

const Banner = () => {
  return (
    <section className="w-full bg-[#EDF1F3] border-b border-gray-100">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12 px-4 lg:px-0">
        <div className="space-y-6">
          <h1 className="text-7xl font-light leading-tight text-gray-900">
            YOUR PRODUCTS
            <br />
            ARE GREAT.
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <button className="font-semibold tracking-wide text-white bg-gray-900 w-56 h-14 uppercase flex items-center justify-center text-lg">
              Shop product
            </button>
          </div>
        </div>

        <div className="">
          <img src={banner} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Banner;