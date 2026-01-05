import React from 'react';
import iph from '../../assets/iphones.png'

const SaleBanner = () => {
  return (
    <section className="w-full bg-white pt-16 pb-20">
      <div className="w-full bg-[#f3f7fa] flex items-center justify-center">
        <div className='grid md:grid-cols-2 gap-10 items-center  overflow-hidden max-w-6xl'>
          <div className="px-16 py-16 space-y-5">
            <p className="text-xs tracking-[0.35em] uppercase text-gray-500 flex items-center gap-3">
              <span className="inline-block h-px w-10 bg-gray-400" />
              10% off
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-7xl font-light text-gray-900">
              New Year Sale
            </h2>
            <button className="mt-4 flex items-center justify-center w-48 h-14 bg-gray-900 text-white text-xs md:text-sm tracking-[0.25em] uppercase">
              Shop sale
            </button>
          </div>

          <div className="flex items-center justify-center">
            <img src={iph} alt="" />
          </div>
          </div>
        </div>
    </section>
  );
};

export default SaleBanner;
