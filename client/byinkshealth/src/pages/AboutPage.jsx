import React from "react";

export default function AboutPage() {
  return (
    <section >
      {/* 🔹 Hero Section */}
      <div
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/aboutImg.jpeg')", // from /public
        }}
      >
        <div className="absolute inset-0 bg-green-900/80"></div>

        <div className="relative z-10 text-center">
          <p className="uppercase tracking-widest text-white/80 mb-3">
            Medical and Health
          </p>
          <h1 className="text-white text-4xl md:text-6xl font-bold">
            About <span className="text-red-500">Us</span>
          </h1>
          <p className="mt-3 text-white font-semibold tracking-wide">
            WHO WE ARE
          </p>
        </div>
      </div>

      {/* 🔹 Company Overview */}
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div>
          <img
            src="/aboutImg.jpeg"
            alt="ByinksHealth Medical Team"
            className="rounded-2xl shadow-xl w-full h-[420px] object-cover"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold text-green-800 mb-4">
            Committed to Better Healthcare
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            ByinksHealth is a trusted healthcare provider dedicated to delivering
            accessible, patient-centered, and innovative medical services. We
            combine modern healthcare technology with compassionate care to meet
            the needs of individuals and families.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our team of qualified professionals is committed to prevention,
            accurate diagnosis, and effective treatment—ensuring every patient
            receives quality care tailored to their needs.
          </p>
        </div>
      </div>

      {/* 🔹 Core Values */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-green-800 mb-3">
              Our Core Values
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              These values guide our medical practice and define our commitment
              to excellence.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <h4 className="font-semibold text-lg mb-2">Compassion</h4>
              <p className="text-gray-600 text-sm">
                We treat every patient with empathy, dignity, and care.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <h4 className="font-semibold text-lg mb-2">Excellence</h4>
              <p className="text-gray-600 text-sm">
                We uphold the highest standards in medical practice.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <h4 className="font-semibold text-lg mb-2">Integrity</h4>
              <p className="text-gray-600 text-sm">
                Transparency and honesty guide everything we do.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
              <h4 className="font-semibold text-lg mb-2">Innovation</h4>
              <p className="text-gray-600 text-sm">
                We adopt modern solutions to improve patient outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 CTA */}
      <div className="bg-green-800 py-16 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Your Health Is Our Priority
        </h2>
        <p className="max-w-xl mx-auto mb-6 text-white/90">
          Book an appointment today and experience professional healthcare you
          can trust.
        </p>
        <a
          href="/appointment"
          className="inline-block bg-red-500 hover:bg-red-600 transition px-8 py-3 rounded-full font-semibold"
        >
          Get Appointment
        </a>
      </div>
    </section>
  );
}
