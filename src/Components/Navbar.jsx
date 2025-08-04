import React from "react";

// Main Navbar Component
function Navbar() {
  return (
    <header className="flex w-full items-center bg-blue-600 dark:bg-dark">
      <div className="container">
        <div className="relative -mx-4 flex items-center justify-between">
          {/* Logo */}
          <div className="w-60 max-w-full px-4">
            <a href="/#" className="block w-full py-5">
              <span className="text-2xl font-bold text-dark dark:text-white">
                Carshi
              </span>
            </a>
          </div>

          {/* Navigation and Button */}
          <div className="flex w-full items-center justify-between px-4">
            {/* Navigation Menu - always visible */}
            <nav
              id="navbarCollapse"
              className="w-full max-w-full px-6 py-5 lg:py-0 lg:px-0"
            >
              <ul className="flex">
                <Navlink href="/#">Home</Navlink>
                <Navlink href="/#">Payment</Navlink>
                <Navlink href="/#">About</Navlink>
                <Navlink href="/#">Blog</Navlink>
              </ul>
            </nav>

            {/* Right Side Button */}
            <div className="justify-end pr-16 sm:flex lg:pr-0">
            <button
                type="button"
                className="text-white bg-gray-800 hover:bg-yellow-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700"
            >
                BOOK-TABLE
            </button>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}

// Navlink Component
function Navlink({ href, children }) {
  return (
    <li>
      <a
        href={href}
        className="flex py-2 text-base font-medium text-body-color hover:text-dark dark:text-dark-6 dark:hover:text-white lg:ml-12"
      >
        {children}
      </a>
    </li>
  );
}

export default Navbar;
