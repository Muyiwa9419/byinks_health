import React, { useState } from "react";

export default function ContactCTA() {
  const [showNumber, setShowNumber] = useState(false);

  return (
    <section className="w-full bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* LEFT TEXT */}
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Need Emergency Medical Assistance?
          </h2>

          {/* RIGHT BUTTON */}
          <button
            onClick={() => setShowNumber(!showNumber)}
            className="
              bg-green-700 
              hover:bg-green-800 
              text-white 
              font-medium 
              px-6 
              py-3 
              rounded-full 
              shadow-md
              transition
              text-sm
            "
          >
            {showNumber ? "+88 564 867 4687" : "Show Contact Number"}
          </button>

        </div>

      </div>
    </section>
  );
}
