import { useState } from "react";

export default function DepartmentsSection() {
  const [active, setActive] = useState(0);

  const departments = [
    { name: "Cardiology", icon: "❤️" },
    { name: "Ophthalmology", icon: "👁️" },
    { name: "Gynecology", icon: "🤰" },
    { name: "Dental Care", icon: "🦷" },
    { name: "Plastic Surgery", icon: "✂️" },
    { name: "Pediatrics", icon: "👶" },
    { name: "Gastrology", icon: "🍽️" },
    { name: "Neurology", icon: "🧠" },
  ];

  return (
    <section className="bg-[#E9FFF3] w-full py-16">
      <div className="max-w-6xl mx-auto text-center px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#B3330C]">
          Our All Department
        </h2>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto">
        Pain itself is something that we avoid, but in certain situations, some discomfort may be necessary. No one rejects, dislikes, or avoids pleasure itself, but sometimes we face consequences.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {departments.map((dept, index) => (
            <div
              key={index}
              onClick={() => setActive(index)}
              className={`flex flex-col items-center justify-center p-6 bg-white rounded-lg
                cursor-pointer transition-all border ${
                  active === index ? "border-green-700 shadow-lg" : "border-transparent"
                }`}
            >
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-full mb-3 text-2xl
                  ${active === index ? "bg-green-700 text-white" : "bg-green-100 text-green-700"}`}
              >
                {dept.icon}
              </div>

              <h4 className="font-semibold text-lg text-[#B3330C]">
                {dept.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
