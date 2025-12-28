import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// 🔐 ID generators (frontend demo)
const generatePatientId = () =>
  `PAT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

const generateConsultantId = () =>
  `CON-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

export default function Register() {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8">
        {!role && (
          <>
            <h2 className="text-2xl font-bold text-center mb-6">
              Register As
            </h2>

            <div className="space-y-4">
              <button
                onClick={() => setRole("patient")}
                className="w-full bg-green-700 text-white py-3 rounded-lg"
              >
                Patient
              </button>

              <button
                onClick={() => setRole("consultant")}
                className="w-full bg-red-500 text-white py-3 rounded-lg"
              >
                Consultant
              </button>
            </div>
          </>
        )}

        {role === "patient" && (
          <PatientForm navigate={navigate} />
        )}

        {role === "consultant" && (
          <ConsultantForm navigate={navigate} />
        )}
      </div>
    </div>
  );
}
