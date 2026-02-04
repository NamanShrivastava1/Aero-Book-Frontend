import { useContext } from "react";
import { AppContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user, logout } = useContext(AppContext);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Please login to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
          <div className="mx-auto h-20 w-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-semibold">
            {user.userName?.charAt(0).toUpperCase()}
          </div>

          <h2 className="mt-4 text-xl font-semibold">{user.userName}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>

          <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
            {user.isAirlineOwner ? "Airline Owner" : "Passenger"}
          </span>

          <button
            onClick={logout}
            className="mt-6 w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Account Information</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Full Name</p>
                <p className="font-medium">{user.userName}</p>
              </div>

              <div>
                <p className="text-gray-500">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>

              <div>
                <p className="text-gray-500">Phone</p>
                <p className="font-medium">{user.phone || "—"}</p>
              </div>

              <div>
                <p className="text-gray-500">Address</p>
                <p className="font-medium">{user.address || "—"}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/bookings"
                className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm hover:bg-blue-700"
              >
                My Bookings
              </Link>

              <Link
                to="/flights"
                className="bg-gray-100 text-gray-800 px-5 py-2 rounded-md text-sm hover:bg-gray-200"
              >
                Book New Flight
              </Link>

              {user.isAirlineOwner && (
                <Link
                  to="/owner/dashboard"
                  className="bg-indigo-600 text-white px-5 py-2 rounded-md text-sm hover:bg-indigo-700"
                >
                  Owner Dashboard
                </Link>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2">Your Activity</h3>
            <p className="text-sm text-gray-500">
              View and manage your flight bookings, cancellations, and history.
            </p>

            <Link
              to="/bookings"
              className="inline-block mt-4 text-blue-600 font-medium hover:underline"
            >
              View all bookings →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
