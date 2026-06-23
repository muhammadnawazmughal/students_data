import React from "react";

const Navbar = () => {
  return (
    <>
    
      <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
       
          <div>
            <h1 className="text-2xl font-bold text-blue-400">
              StudentMS
            </h1>
          </div>

          <ul className="hidden md:flex gap-8 font-medium">
            <li className="hover:text-blue-400 cursor-pointer transition">
              Home
            </li>
            <li className="hover:text-blue-400 cursor-pointer transition">
              Students
            </li>
            <li className="hover:text-blue-400 cursor-pointer transition">
              Results
            </li>
            <li className="hover:text-blue-400 cursor-pointer transition">
              About
            </li>
            <li className="hover:text-blue-400 cursor-pointer transition">
              Contact
            </li>
          </ul>

         
          <button className="bg-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 transition">
            Login
          </button>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            
          
            <div>
              <h1 className="text-5xl font-bold leading-tight mb-6">
                Student Management
                <span className="block text-yellow-300">
                  Dashboard System
                </span>
              </h1>

              <p className="text-lg text-gray-200 mb-8">
                Manage students, track attendance, monitor
                results, and generate reports with a modern
                React & Tailwind CSS dashboard.
              </p>

              <div className="flex gap-4">
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
                  Get Started
                </button>

                <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition">
                  Learn More
                </button>
              </div>
            </div>

            
            <div className="flex justify-center">
              <div className="bg-white text-gray-800 p-8 rounded-2xl shadow-2xl w-80">
                <h2 className="text-2xl font-bold mb-4 text-center">
                  Quick Stats
                </h2>

                <div className="space-y-4">
                  <div className="bg-blue-100 p-4 rounded-lg">
                    <h3 className="font-bold">Total Students</h3>
                    <p className="text-2xl text-blue-600">500+</p>
                  </div>

                  <div className="bg-green-100 p-4 rounded-lg">
                    <h3 className="font-bold">Passed Students</h3>
                    <p className="text-2xl text-green-600">450+</p>
                  </div>

                  <div className="bg-yellow-100 p-4 rounded-lg">
                    <h3 className="font-bold">Teachers</h3>
                    <p className="text-2xl text-yellow-600">50+</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Navbar;