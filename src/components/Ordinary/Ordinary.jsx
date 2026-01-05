import React from 'react'
import phone from '../../assets/iphone.png'


const Ordinary = () => {
  return (
    <section className="w-full bg-white py-12 md:py-16" id="mobile">
      <div className="max-w-6xl mx-auto px-4 lg:px-0 space-y-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-gray-100 pb-10">
          <div className="flex flex-col items-start text-start gap-2 px-4">
            <div className="text-sky-500 text-2xl">🚚</div>
            <h3 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gray-800">
              Free delivery
            </h3>
            <p className="text-xs text-gray-500 max-w-xs">
              Consectetur adipi elit lorem ipsum dolor sit amet.
            </p>
          </div>

          <div className="flex flex-col items-start text-start gap-2 px-4">
            <div className="text-sky-500 text-2xl">✅</div>
            <h3 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gray-800">
              Quality guarantee
            </h3>
            <p className="text-xs text-gray-500 max-w-xs">
              Dolor sit amet erosn ipsum mcons ectetur adipi elit.
            </p>
          </div>

          <div className="flex flex-col items-start text-start gap-2 px-4">
            <div className="text-sky-500 text-2xl">⏰</div>
            <h3 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gray-800">
              Daily offers
            </h3>
            <p className="text-xs text-gray-500 max-w-xs">
              Amet erosn ipsum dolor sit lorem ipsum dolor sit.
            </p>
          </div>

          <div className="flex flex-col items-start text-start gap-2 px-4">
            <div className="text-sky-500 text-2xl">🔒</div>
            <h3 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-gray-800">
              100% secure payment
            </h3>
            <p className="text-xs text-gray-500 max-w-xs">
              Rem ipsum dolor sit amet, consectetur adipi elit.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xs md:text-sm tracking-[0.3em] uppercase text-gray-800">
              Mobile products
            </h2>
            <button className="text-[11px] font-medium tracking-[0.25em] uppercase text-gray-400 hover:text-gray-700">
              Go to shop
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="group overflow-hidden">
              <img src={phone} alt="" />
              <div className="flex items-center justify-between px-3 py-4 text-xs">
                <p className="uppercase tracking-[0.22em] text-gray-700">iPhone 10</p>
                <p className="text-sky-500 font-semibold">$980</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <img src={phone} alt="" />
              <div className="flex items-center justify-between px-3 py-4 text-xs">
                <p className="uppercase tracking-[0.22em] text-gray-700">iPhone 11</p>
                <p className="text-sky-500 font-semibold">$1100</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <img src={phone} alt="" />
              <div className="flex items-center justify-between px-3 py-4 text-xs">
                <p className="uppercase tracking-[0.22em] text-gray-700">iPhone 8</p>
                <p className="text-sky-500 font-semibold">$780</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <img src={phone} alt="" />
              <div className="flex items-center justify-between px-3 py-4 text-xs">
                <p className="uppercase tracking-[0.22em] text-gray-700">iPhone 13</p>
                <p className="text-sky-500 font-semibold">$1500</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-4 mb-16">
            <span className="h-3 w-3 rounded-full bg-gray-800" />
            <span className="h-3 w-3 rounded-full bg-gray-300" />
            <span className="h-3 w-3 rounded-full bg-gray-300" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xs md:text-sm tracking-[0.3em] uppercase text-gray-800">
              Smart watches
            </h2>
            <button className="text-[11px] font-medium tracking-[0.25em] uppercase text-gray-400 hover:text-gray-700">
              Go to shop
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="group relative overflow-hidden">
              <img src={phone} alt="" />
              <button className="absolute bottom-16 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gray-900 text-white text-[11px] tracking-[0.2em] uppercase rounded-full shadow-md group-hover:bg-black">
                Add to cart
              </button>
              <div className="flex items-center justify-between px-3 py-4 text-xs">
                <p className="uppercase tracking-[0.22em] text-gray-700">Pink watch</p>
                <p className="text-sky-500 font-semibold">$870</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <img src={phone} alt="" />
              <div className="flex items-center justify-between px-3 py-4 text-xs">
                <p className="uppercase tracking-[0.22em] text-gray-700">Heavy watch</p>
                <p className="text-sky-500 font-semibold">$680</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <img src={phone} alt="" />
              <div className="flex items-center justify-between px-3 py-4 text-xs">
                <p className="uppercase tracking-[0.22em] text-gray-700">Spotted watch</p>
                <p className="text-sky-500 font-semibold">$750</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <img src={phone} alt="" />
              <div className="flex items-center justify-between px-3 py-4 text-xs">
                <p className="uppercase tracking-[0.22em] text-gray-700">Black watch</p>
                <p className="text-sky-500 font-semibold">$650</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="h-3 w-3 rounded-full bg-gray-800" />
            <span className="h-3 w-3 rounded-full bg-gray-300" />
            <span className="h-3 w-3 rounded-full bg-gray-300" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Ordinary