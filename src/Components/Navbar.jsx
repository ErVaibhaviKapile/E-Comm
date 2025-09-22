import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-3 py-4 flex items-center justify-between">
        
        {/* Logo */}
<div className="flex items-center space-x-2 flex-shrink-0">
  <div className="w-7 h-7 bg-sky-500 rounded-full flex items-center justify-center text-white font-bold">
    ◉
  </div>
  <h1 className="text-2xl font-bold text-gray-900">E-Comm</h1>
</div>


        {/* Hamburger (Mobile only) */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-gray-700 focus:outline-none"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Center Navigation Links */}
        <div className="hidden lg:flex flex-1 justify-center">
          <ul className="flex space-x-15 text-md font-medium text-gray-800">
            <li><a href="#" className="hover:text-blue-600">HOME</a></li>
            <li><a href="#" className="hover:text-blue-600">BAG</a></li>
            <li><a href="#" className="hover:text-blue-600">SNEAKERS</a></li>
            <li><a href="#" className="hover:text-blue-600">BELT</a></li>
            <li><a href="#" className="hover:text-blue-600">CONTACT</a></li>
          </ul>
        </div>

        {/* Cart */}
        <div className="hidden lg:flex items-center space-x-2">
          <span className="material-symbols-outlined text-gray-800">shopping_cart</span>
          <span className="text-sm text-gray-700">Items $0.00</span>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden px-6 pb-4">
          <ul className="flex flex-col space-y-4 text-md font-medium text-gray-800">
            <li><a href="#" className="hover:text-blue-600">HOME</a></li>
            <li><a href="#" className="hover:text-blue-600">BAG</a></li>
            <li><a href="#" className="hover:text-blue-600">SNEAKERS</a></li>
            <li><a href="#" className="hover:text-blue-600">BELT</a></li>
            <li><a href="#" className="hover:text-blue-600">CONTACT</a></li>
          </ul>
          <div className="flex items-center space-x-2 mt-4">
            <span className="material-symbols-outlined text-gray-800">shopping_cart</span>
            <span className="text-md text-gray-700">Items $0.00</span>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
