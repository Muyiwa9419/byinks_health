import React from "react";

/**
 * ProvidersSection.jsx
 * - Uses Tailwind utility classes
 * - Replace IMAGE_URL with your real per-doctor images if available
 */
const IMAGE_URL = "/mnt/data/69f14a62-e3ba-498a-bb0e-cac9144dd05d.png";

const doctors = [
  { name: "Chriss Taylor", title: "Internal Medicine", img: IMAGE_URL },
  { name: "Jonshon Aliven", title: "Internal Medicine", img: IMAGE_URL },
  { name: "Trikien Munaska", title: "Internal Medicine", img: IMAGE_URL },
  { name: "Khabian Jerry", title: "Internal Medicine", img: IMAGE_URL },
  { name: "Chriss Taylor", title: "Internal Medicine", img: IMAGE_URL },
  { name: "Jonshon Aliven", title: "Internal Medicine", img: IMAGE_URL },
  { name: "Trikien Munaska", title: "Internal Medicine", img: IMAGE_URL },
];

export default function ProvidersSection() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#B3330C]">
            Professional Care Provider
          </h3>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Providing expert care and compassionate service — our team is ready
            to support your health journey every step of the way.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {doctors.map((d, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
            >
              <div className="w-full h-44 bg-gray-100">
                <img
                  src={d.img}
                  alt={d.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 text-center">
                <div className="text-lg font-semibold text-[#B3330C]">
                  {d.name}
                </div>
                <div className="text-sm text-green-700 mt-1">
                  {d.title}
                </div>
              </div>
            </div>
          ))}

          {/* Join our team CTA card (last grid item) */}
          <div className="flex items-center justify-center rounded-xl shadow-md overflow-hidden bg-green-700 text-white p-6">
            <div className="text-left">
              <h4 className="text-xl font-bold">Join our team</h4>
              <p className="text-sm mt-2 max-w-xs">
                Become part of our team — we are hiring compassionate and skilled medical professionals.
              </p>

              <button
                className="mt-4 inline-flex items-center gap-2 bg-white text-green-700 px-4 py-2 rounded-full font-semibold"
                onClick={() => window.location.href = "mailto:careers@yourclinic.com"}
              >
                Apply now
                <span className="inline-block w-6 h-6 rounded-full bg-green-700 text-white flex items-center justify-center">+</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
