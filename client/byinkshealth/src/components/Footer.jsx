export default function Footer() {
    return (
      <footer className="bg-[#d8f8e3] pt-16 relative">
        {/* Top Decorative Curve */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
          <img
            src="/footer-bg.png" // place decorative background SVG here
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
  
        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + Description */}
          <div>
            <img
              src="/logo.png"
              alt="ByinksHealth"
              className="w-32 mb-4"
            />
            <p className="text-gray-700 text-sm leading-relaxed max-w-xs">
              Lorem ipsum dolor sit amet, consectetur adipi scing elit eiusmod tempor incidid ut labore magna aliqua.
            </p>
  
            {/* Social Icons */}
            <div className="flex gap-3 mt-4">
              <a className="w-8 h-8 flex items-center justify-center bg-white shadow rounded-full" href="#">
                <i className="fab fa-facebook-f text-red-600"></i>
              </a>
  
              <a className="w-8 h-8 flex items-center justify-center bg-white shadow rounded-full" href="#">
                <i className="fab fa-twitter text-red-600"></i>
              </a>
  
              <a className="w-8 h-8 flex items-center justify-center bg-white shadow rounded-full" href="#">
                <i className="fab fa-google-plus-g text-red-600"></i>
              </a>
  
              <a className="w-8 h-8 flex items-center justify-center bg-white shadow rounded-full" href="#">
                <i className="fab fa-linkedin-in text-red-600"></i>
              </a>
            </div>
          </div>
  
          {/* Departments */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Departments</h3>
            <ul className="space-y-2 text-sm">
              <li>Family Medicine</li>
              <li>Women’s Health</li>
              <li>Optician</li>
              <li>Pediatrics</li>
              <li>Dermatology</li>
            </ul>
          </div>
  
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>Our Doctors</li>
              <li>Appointment</li>
              <li>Blog Post</li>
              <li>Shop Product</li>
              <li>Contact Us</li>
            </ul>
          </div>
  
          {/* Blog Posts */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Blog Post</h3>
  
            {/* <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-red-600">22.12.2019</p>
                <p className="text-sm text-gray-700">
                  
                </p>
              </div>
  
              <div>
                <p className="text-sm font-semibold text-red-600">22.12.2019</p>
                <p className="text-sm text-gray-700">
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa...
                </p>
              </div>
            </div> */}
          </div>
        </div>
  
        {/* Bottom Copyright Bar */}
        <div className="bg-[#b32717] text-center text-white py-4 mt-12">
          Copyright © 2025 &nbsp; All Rights Reserved.
        </div>
      </footer>
    );
  }
  