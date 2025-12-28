import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 text-white flex items-center justify-center rounded-full font-bold">
              BIL
            </div>
            <div className="font-semibold text-lg">ByinksHealth</div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-gray-700">
          <Link to="/" className="hover:text-green-600">
            Home
            </Link>
            <Link to="/about" className="hover:text-green-600">
              About
            </Link>
            <a href="#" className="hover:text-green-600">Department</a>
            <a href="#" className="hover:text-green-600">Pages</a>
            <a href="#" className="hover:text-green-600">Blog</a>
            <a href="#" className="hover:text-green-600">Contact</a>
          </nav>

          {/* Right actions (desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="border border-gray-200 px-3 py-1 rounded-md text-sm">Log in</a>
            <a href="#" className="bg-red-500 text-white px-3 py-1 rounded-md text-sm"><Link to="/register">Get Appointment</Link>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Toggle navigation"
              className="p-2 rounded-md focus:ring-2 focus:ring-green-500"
            >
              {open ? (
                // X icon
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav panel */}
      <div className={`${open ? "max-h-screen" : "max-h-0"} md:hidden overflow-hidden transition-[max-height] duration-300`}>
        <div className="px-4 pb-6 space-y-3">
          <a href="#" className="block py-2 text-gray-700">Home</a>
          <a href="#" className="block py-2 text-gray-700">About</a>
          <a href="#" className="block py-2 text-gray-700">Department</a>
          <a href="#" className="block py-2 text-gray-700">Pages</a>
          <a href="#" className="block py-2 text-gray-700">Blog</a>
          <a href="#" className="block py-2 text-gray-700">Contact</a>

          <div className="pt-2 border-t border-gray-100">
            <a href="#" className="block py-2 text-sm text-gray-700">Log in</a>
            <a href="#" className="mt-2 inline-block bg-red-500 text-white px-4 py-2 rounded-md text-sm">Get Appointment</a>
          </div>
        </div>
      </div>
    </header>
  );
}
