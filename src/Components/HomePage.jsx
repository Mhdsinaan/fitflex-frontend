import React, { useState } from "react";
import LoginModal from "../modal/LoginModal";
import UserRegistration from "../modal/UserRegistration";

function HomePage() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Open Registration modal from Login
  const openRegisterFromLogin = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  // Open Login modal from Registration
  const openLoginFromRegister = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Landing Page Content */}
      <div className={`relative transition-all duration-300 ${showLogin || showRegister ? "blur-sm" : ""}`}>
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-orange-200 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-30 animate-pulse" />

        {/* Main Content */}
        <div className="relative flex flex-col items-center justify-center min-h-screen px-6 md:flex-row md:justify-between md:px-12 lg:px-20 gap-10">
          {/* Text Section */}
          <div className="flex flex-col items-center text-center gap-6 md:items-start md:text-left md:flex-1">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight">
              Healthy <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">inside</span>
            </h1>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif italic text-gray-800 leading-tight">
              Fresh <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-yellow-500">outside</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-md mt-4">
              Start your fitness journey today and discover the best version of yourself.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button
                onClick={() => setShowRegister(true)}
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition"
              >
                Sign Up
              </button>
              <button
                onClick={() => setShowLogin(true)}
                className="px-8 py-4 bg-white text-gray-800 font-semibold rounded-xl shadow-md hover:shadow-lg border transition"
              >
                Login
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative md:flex-1">
            <img
              src="https://png.pngtree.com/png-vector/20241109/ourmid/pngtree-defined-muscles-on-a-bodybuilder-during-bicep-training-with-weights-png-image_14337309.png"
              alt="Gym"
              className="relative w-full max-w-2xl rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSignUpClick={openRegisterFromLogin} // switch to registration
      />

      {/* Registration Modal */}
      <UserRegistration
        isOpen={showRegister}
        onClose={() => setShowRegister(false)}
        onRegistered={openLoginFromRegister} // open login after registration success
        onAlreadyHaveAccount={openLoginFromRegister} // switch to login if user already has account
      />
    </div>
  );
}

export default HomePage;
