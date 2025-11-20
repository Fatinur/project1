import { useState } from "react";
import { MagnifyingGlassIcon, EllipsisHorizontalIcon } from "@heroicons/react/24/outline";
import ThemeToggle from "./themetoggle";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full shadow-sm bg-white fixed top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        
        {/* LEFT SECTION: Dropdown + Logo */}
        <div className="flex items-center gap-4">
          
          {/* Dropdown Icon for mobile */}
          <div className="relative lg:hidden">
            <EllipsisHorizontalIcon
              className="h-7 w-7 text-gray-700 cursor-pointer hover:text-black transition-colors"
              onClick={() => setOpen(!open)}
            />  

            {/* Mobile Dropdown */}
            {open && (
              <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg border rounded-lg p-2 flex flex-col gap-1 lg:hidden">
                <a className="block px-3 py-2 hover:bg-gray-100 rounded">Home</a>
                <a className="block px-3 py-2 hover:bg-gray-100 rounded">Services</a>
                <a className="block px-3 py-2 hover:bg-gray-100 rounded">About</a>
                <a className="block px-3 py-2 hover:bg-gray-100 rounded">Contact</a>
              </div>
            )}
          </div>

          {/* Logo */}
          <div className="text-2xl font-bold cursor-pointer">
            MyLogo
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex gap-4 ml-6">
            <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Services</a>
            <a href="#" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>

        {/* RIGHT SECTION: Search + Auth Buttons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <MagnifyingGlassIcon className="h-6 w-6 text-gray-700 cursor-pointer hover:text-black transition-colors" />

          <ThemeToggle />

          <button className="hidden sm:block px-4 py-1 border rounded-lg hover:bg-gray-100 text-sm transition-colors">
            Login
          </button>
          <button className="hidden sm:block px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
            Register
          </button>

          {/* Mobile Auth Buttons */}
          <div className="flex flex-col gap-2 sm:hidden ml-2">
            <button className="px-4 py-1 border rounded-lg hover:bg-gray-100 text-sm transition-colors">
              Login
            </button>
            <button className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors">
              Register
            </button>
          </div>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;