import React from "react";

/**
 * InfoStatsSection.jsx
 * Uses Tailwind CSS utilities.
 * Background/pattern image path (uploaded): /mnt/data/b5cafcfa-b26a-429e-bb8c-7a4aed27c61b.png
 */

export default function InfoStatsSection() {
  const bgImage = "/mnt/data/b5cafcfa-b26a-429e-bb8c-7a4aed27c61b.png";

  return (
    <section
      className="w-full py-12"
      style={{
        backgroundColor: "#E9FFF3"
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left card */}
          <div className="lg:col-span-4 flex justify-start">
            <div className="bg-white rounded-xl shadow-md p-6 sm:p-8 w-full max-w-sm border border-transparent">
              <h3 className="text-xl font-extrabold text-[#B3330C] mb-4">
                We always ready <br /> for a challenge.
              </h3>

              <div className="flex items-center gap-3 mb-3">
                {/* phone icon */}
                <div className="w-8 h-8 rounded-full bg-green-700 text-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h2l2 7-2 2a11 11 0 005 5l2-2 7 2v2a1 1 0 01-1 1A18 18 0 013 5a1 1 0 011-1z" />
                  </svg>
                </div>
                <div className="text-sm text-slate-700">+00 568 467 46</div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                {/* email icon */}
                <div className="w-8 h-8 rounded-full bg-yellow-400 text-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 8h18V6a2 2 0 00-2-2H5a2 2 0 00-2 2v10z" />
                  </svg>
                </div>
                <div className="text-sm text-slate-700">byinkshealth@gmail.com</div>
              </div>

              <div className="mt-4">
                <a
                  href="tel:+0056846746"
                  className="inline-block bg-green-700 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm"
                >
                  Call Now
                </a>
                <a
                  href="mailto:byinkshealth@gmail.com"
                  className="inline-block ml-3 text-sm text-green-700 underline"
                >
                  Email Us
                </a>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="lg:col-span-8">
            <div className="relative rounded-lg p-6 lg:p-10" style={{
              backgroundImage: `url('${bgImage}')`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right center',
              backgroundSize: '240px',
            }}>
              <div className="max-w-2xl">
                <h4 className="text-lg font-bold text-[#B3330C] mb-3">Pain itself is to be avoided, even when it occurs in pleasure, in order to avoid pain and no further trouble.</h4>
                <p className="text-sm text-slate-700 mb-6">
                  But do allow for a period of time to put in work and effort causing great hardship, to reduce trouble, who would engage in strenuous activity except to obtain some benefit.
                </p>

                {/* stats */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-green-700 shadow">
                      {/* client icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11c1.657 0 3-1.343 3-3S17.657 5 16 5s-3 1.343-3 3 1.343 3 3 3zM6 11c1.657 0 3-1.343 3-3S7.657 5 6 5 3 6.343 3 8s1.343 3 3 3zm10 2c-2.33 0-7 1.17-7 3.5V20h14v-3.5C23 14.17 18.33 13 16 13z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-[#B3330C]">8648+</div>
                      <div className="text-sm text-slate-600">Satisfied Clients</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-green-700 shadow">
                      {/* trophy icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 21h8M12 17v4M7 4h10M7 4c0 2.5-2 4.5-2 4.5v3A5.5 5.5 0 0010.5 17H13a5.5 5.5 0 005.5-5.5v-3S17 6.5 17 4" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-[#B3330C]">1+</div>
                      <div className="text-sm text-slate-600">World Awards</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
