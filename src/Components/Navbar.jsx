import React, { useState } from "react";
import LoginModal from "../modal/LoginModal";
import UserRegistration from "../modal/UserRegistration";

function Navbar() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Open Registration from Login
  const openRegisterFromLogin = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  // Open Login from Registration
  const openLoginFromRegister = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  return (
    <>
      <nav className="bg-white px-8 py-4 shadow-sm">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center">
            <h2 className="text-2xl font-bold text-orange-500 tracking-wide">
              FlexFit
            </h2>
          </div>

          <ul className="flex gap-8 items-center">
            <li className="text-gray-900 font-medium hover:text-orange-500 cursor-pointer transition-colors duration-300">
              Home
            </li>
            <li className="text-gray-600 font-medium hover:text-orange-500 cursor-pointer transition-colors duration-300">
              Pricing
            </li>
            <li className="text-gray-600 font-medium hover:text-orange-500 cursor-pointer transition-colors duration-300">
              About us
            </li>
            <li className="text-gray-600 font-medium hover:text-orange-500 cursor-pointer transition-colors duration-300">
              Contact
            </li>
          </ul>

          <button
            onClick={() => setShowLogin(true)}
            className="bg-orange-500 text-white px-6 py-3 rounded-md font-medium hover:bg-orange-600 transition-colors duration-300 shadow-sm"
          >
            LOGIN
          </button>
        </div>
      </nav>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSignUpClick={openRegisterFromLogin} // Switch to Sign Up
      />

      {/* Registration Modal */}
      <UserRegistration
        isOpen={showRegister}
        onClose={() => setShowRegister(false)}
        onAlreadyHaveAccount={openLoginFromRegister} // Switch to Login
      />
    </>
  );
}

export default Navbar;
