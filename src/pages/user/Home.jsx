import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AuthContext";

const Home = () => {
  const { user, logout } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/AeroBook.png" className="h-16" />
            <span className="font-semibold text-lg">AeroBook</span>
          </div>

          <div className="flex items-center gap-6 relative">
            <Link
              to="/flights"
              className="text-sm text-gray-600 hover:text-black"
            >
              Book Flights
            </Link>

            <Link
              to="/support"
              className="text-sm text-gray-600 hover:text-black"
            >
              Support
            </Link>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setOpen(!open)}
                  className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-full hover:bg-gray-200"
                >
                  <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold">
                    {user.userName?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium">{user.userName}</span>
                </button>

                {open && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-md border text-sm z-50">
                    <div className="px-4 py-3 border-b">
                      <p className="font-medium">{user.userName}</p>
                      <p className="text-xs text-gray-500">
                        {user.isAirlineOwner ? "Airline Owner" : "Passenger"}
                      </p>
                    </div>

                    <Link
                      to="/profile"
                      className="px-4 py-2 hover:bg-gray-100 block"
                    >
                      My Profile
                    </Link>

                    {user.isAirlineOwner ? (
                      <Link
                        to="/owner/dashboard"
                        className="px-4 py-2 hover:bg-gray-100 block"
                      >
                        Owner Dashboard
                      </Link>
                    ) : (
                      <Link
                        to="/bookings"
                        className="px-4 py-2 hover:bg-gray-100 block"
                      >
                        My Bookings
                      </Link>
                    )}

                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-700 hover:text-black"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold text-center mb-8">
          Choose Your Experience
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow p-4">
            <img
              src="https://images.unsplash.com/photo-1529070538774-1843cb3265df"
              className="rounded-lg mb-4"
              alt="Passenger"
            />
            <h3 className="font-semibold text-lg">Passenger</h3>
            <p className="text-sm text-gray-600 mt-1">
              Find flights, check-in online, and manage your personal travels.
            </p>
            <Link
              to="/flights"
              className="block text-center mt-4 bg-blue-50 text-blue-600 py-2 rounded-md font-medium"
            >
              Book a Flight
            </Link>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
              className="rounded-lg mb-4"
              alt="Owner"
            />
            <h3 className="font-semibold text-lg">Airline Owner</h3>
            <p className="text-sm text-gray-600 mt-1">
              Manage your fleet, schedules, and analytics in real-time.
            </p>
            <Link
              to="/owner/dashboard"
              className="block text-center mt-4 bg-blue-50 text-blue-600 py-2 rounded-md font-medium"
            >
              Start Your Airline
            </Link>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-linear-to-r from-blue-600 to-blue-900 text-white rounded-2xl p-10 text-center">
          <h2 className="text-3xl font-bold">
            Book Flights. Manage Airlines.
            <br /> All in One Platform.
          </h2>
          <p className="text-sm mt-3 text-blue-100">
            Seamless airline booking and management for the modern era.
          </p>

          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <Link
              to="/flights"
              className="bg-white text-blue-700 px-6 py-3 rounded-md font-medium"
            >
              Book a Flight
            </Link>
            <Link
              to="/owner/dashboard"
              className="bg-blue-500 px-6 py-3 rounded-md font-medium"
            >
              Manage Dashboard
            </Link>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h3 className="font-semibold mb-6">Platform Features</h3>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h4 className="font-medium">Fast Flight Booking</h4>
            <p className="text-sm text-gray-600 mt-2">
              Search and book flights in under 60 seconds.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h4 className="font-medium">Secure Payments</h4>
            <p className="text-sm text-gray-600 mt-2">
              Industry-grade security with trusted payment gateways.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h4 className="font-medium">Owner Dashboard</h4>
            <p className="text-sm text-gray-600 mt-2">
              Advanced tools for airline owners to manage operations.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-gray-100 rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h4 className="font-medium">Ready to take off?</h4>
            <p className="text-sm text-gray-600">
              Quickly access your frequent travel actions.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              to="/flights"
              className="bg-blue-600 text-white px-4 py-2 rounded-md"
            >
              Book New Flight
            </Link>
            <Link
              to="/bookings"
              className="bg-white border px-4 py-2 rounded-md"
            >
              View Bookings
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="bg-blue-600 text-white rounded-2xl p-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-2xl font-semibold">Become an Airline Owner</h3>
            <p className="text-sm text-blue-100 mt-2 max-w-md">
              Scale your airline business and reach millions of passengers
              worldwide.
            </p>
          </div>

          <Link
            to="/owner/register"
            className="bg-white text-blue-600 px-6 py-3 rounded-md font-medium"
          >
            Register Your Airline
          </Link>
        </div>
      </section>

      <footer className="bg-white border-t mt-10">
        <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6 text-sm text-gray-600">
          <div>
            <img src="/AeroBook.png" className="h-8 mb-2" />
            <p>
              The world’s most advanced airline management and booking platform.
            </p>
          </div>

          <div>
            <p className="font-medium mb-2">Company</p>
            <p>About Us</p>
            <p>Careers</p>
            <p>Contact</p>
          </div>

          <div>
            <p className="font-medium mb-2">Legal</p>
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
            <p>Cookie Policy</p>
          </div>
        </div>

        <div className="text-center text-xs text-gray-400 py-4">
          © 2026 AeroBook Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
