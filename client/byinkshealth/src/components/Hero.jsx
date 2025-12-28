import React from "react";


const BG_IMAGE = "/public/BG_IMAGE.svg";

export default function Hero() {
  return (
    <section
      className="w-full bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.28), rgba(0,0,0,0.12)), url('${BG_IMAGE}')`
      }}
    >
      {/* Responsive heights: small screens shorter; large screens tall */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 py-16 sm:py-20 lg:py-28">
          <div className="lg:col-span-7">
            <div className=" p-6 sm:p-8 md:p-10 rounded-2x max-w-2xl">
              <p className="text-sm font-semibold text-green-700 uppercase mb-3">Medical And Health</p>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                A professional<br />and friendly care provider.
              </h1>

              <p className="text-gray-600 mb-6">
              Experience trusted, professional healthcare designed to support your well-being with compassion and expertise.
              </p>

              <div className="flex flex-wrap gap-3">
                <a className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-medium px-4 py-2 rounded-full shadow-sm text-sm" href="#">
                  All Doctors
                </a>
                <a className="inline-flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-full text-gray-700 hover:bg-gray-50 text-sm" href="#">
                  Learn More
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Decorative ribbon on large screens */}
      <div className="hidden lg:block absolute right-6 top-20">
        <div style={{ clipPath: "polygon(0 0, 100% 0, 85% 100%, 0% 100%)" }} className="bg-green-700 text-white px-8 py-3" />
      </div>
    </section>
  );
}
