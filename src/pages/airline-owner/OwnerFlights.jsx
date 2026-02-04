import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useFlights } from "../../context/FlightContext";
import { deleteFlightApi } from "../../services/flight.api";
import { useContext } from "react";
import { AppContext } from "../../context/AuthContext";
import toast from "react-hot-toast";

const OwnerFlights = () => {
  const { user, logout } = useContext(AppContext);
  const { flights, loading, fetchOwnerFlights } = useFlights();

  useEffect(() => {
    fetchOwnerFlights();
  }, []);

  const handleDelete = async (flightId) => {
    if (!confirm("Are you sure you want to delete this flight?")) return;

    try {
      await deleteFlightApi(flightId);
      toast.success("Flight deleted");
      fetchOwnerFlights();
    } catch (err) {
      toast.error("Failed to delete flight");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-white border-r p-5">
        <div className="flex items-center gap-2 mb-8">
          <img src="/AeroBook.png" className="h-10" />
          <div>
            <p className="font-semibold">AeroBook</p>
            <p className="text-xs text-gray-500">Owner Portal</p>
          </div>
        </div>

        <nav className="space-y-2 text-sm">
          <Link
            to="/owner/dashboard"
            className="block px-3 py-2 rounded hover:bg-gray-100"
          >
            Dashboard
          </Link>
          <Link
            to="/owner/flights"
            className="block px-3 py-2 rounded bg-blue-100 text-blue-700 font-medium"
          >
            Flights
          </Link>
          <Link
            to="/owner/bookings"
            className="block px-3 py-2 rounded hover:bg-gray-100"
          >
            Bookings
          </Link>
          <button
            onClick={logout}
            className="text-red-600 px-3 py-2 mt-6 text-left"
          >
            Logout
          </button>
        </nav>
      </aside>
      <main className="flex-1">
        {/* TOP BAR */}
        <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">My Flights</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {user?.userName} (Owner)
            </span>
            <Link
              to="/owner/create-flight"
              className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
            >
              Create Flight
            </Link>
          </div>
        </div>

        <div className="p-6">
          {loading && <p>Loading flights...</p>}

          {!loading && flights.length === 0 && (
            <div className="bg-white rounded p-6 text-center text-gray-500">
              No flights created yet
            </div>
          )}

          {!loading && flights.length > 0 && (
            <div className="bg-white rounded-xl shadow overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-left">
                  <tr>
                    <th className="p-4">Flight No</th>
                    <th className="p-4">Route</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Time</th>
                    <th className="p-4">Fare</th>
                    <th className="p-4">Seats</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {flights.map((flight) => (
                    <tr key={flight._id} className="border-t">
                      <td className="p-4 font-medium">{flight.flightNumber}</td>
                      <td className="p-4">
                        {flight.from} → {flight.to}
                      </td>
                      <td className="p-4">{flight.date}</td>
                      <td className="p-4">
                        {flight.departureTime} – {flight.arrivalTime}
                      </td>
                      <td className="p-4">₹{flight.fare}</td>
                      <td className="p-4">
                        {flight.seatsAvailable}/{flight.totalSeats}
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs">
                          {flight.status}
                        </span>
                      </td>
                      <td className="p-4 space-x-2">
                        <Link
                          to={`/owner/update-flight/${flight._id}`}
                          className="text-blue-600 text-xs"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(flight._id)}
                          className="text-red-600 text-xs"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default OwnerFlights;
