import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AuthContext";
import { getOwnerFlightsApi } from "../../services/flight.api";

const OwnerDashboard = () => {
  const { user, logout } = useContext(AppContext);
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOwnerFlights();
  }, []);

  const fetchOwnerFlights = async () => {
    try {
      const { data } = await getOwnerFlightsApi();
      setFlights(data.data); 
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-white border-r flex flex-col">
        <div className="px-6 py-5 border-b">
          <h1 className="text-xl font-bold">AeroBook</h1>
          <p className="text-sm text-gray-500">Owner Portal</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
          <Link
            to="/owner/dashboard"
            className={`block px-4 py-2 rounded ${
              location.pathname === "/owner/dashboard"
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Dashboard
          </Link>

          <Link
            to="/owner/flights"
            className={`block px-4 py-2 rounded ${
              location.pathname === "/owner/flights"
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Flights
          </Link>

          <Link
            to="/owner/bookings"
            className="block px-4 py-2 rounded text-gray-600 hover:bg-gray-50"
          >
            Bookings
          </Link>
        </nav>

        <div className="px-4 py-4 border-t">
          <button
            onClick={logout}
            className="w-full text-left text-red-600 text-sm"
          >
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold">Dashboard Overview</h1>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium">{user?.userName}</p>
              <p className="text-xs text-gray-500">Airline Owner</p>
            </div>

            <div className="h-9 w-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
              {user?.userName?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="p-8 space-y-6">
          <div className="bg-white rounded-xl shadow p-5 flex justify-between items-center">
            <div>
              <h2 className="font-semibold">Quick Actions</h2>
              <p className="text-sm text-gray-500">
                Manage your airline operations
              </p>
            </div>

            <div className="flex gap-3">
              <Link
                to="/owner/create-airline"
                className="px-4 py-2 border rounded-md text-sm"
              >
                Create Airline
              </Link>
              <Link
                to="/owner/create-flight"
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm"
              >
                Create Flight
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow">
            <div className="px-6 py-4 border-b flex justify-between items-center">
              <h2 className="font-semibold">My Flights</h2>
              <span className="text-sm text-gray-500">
                {flights.length} flights
              </span>
            </div>

            {loading && <p className="p-6 text-gray-500">Loading flights...</p>}

            {!loading && flights.length === 0 && (
              <p className="p-6 text-gray-500">No flights created yet</p>
            )}

            {!loading && flights.length > 0 && (
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="p-4 text-left">Flight No</th>
                    <th className="p-4 text-left">Route</th>
                    <th className="p-4 text-left">Departure</th>
                    <th className="p-4 text-left">Fare</th>
                    <th className="p-4 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {flights.map((f) => (
                    <tr key={f._id} className="border-t">
                      <td className="p-4">{f.flightNumber}</td>
                      <td className="p-4">
                        {f.from} → {f.to}
                      </td>
                      <td className="p-4">
                        {f.date}
                        <div className="text-xs text-gray-500">
                          {f.departureTime}
                        </div>
                      </td>
                      <td className="p-4">₹{f.fare}</td>
                      <td className="p-4">
                        <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
                          {f.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default OwnerDashboard;
