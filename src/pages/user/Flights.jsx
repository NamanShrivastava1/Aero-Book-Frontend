import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AuthContext";
import { useFlights } from "../../context/FlightContext";

const Flights = () => {
  const { user, logout } = useContext(AppContext);
  const { flights = [], loading, fetchPublicFlights } = useFlights();

  const [open, setOpen] = useState(false);

  const [filters, setFilters] = useState({
    from: "",
    to: "",
    date: "",
  });

  const [maxPrice, setMaxPrice] = useState(5000);

  useEffect(() => {
    applyFilters();
  }, []);

  const applyFilters = () => {
    fetchPublicFlights({
      from: filters.from || undefined,
      to: filters.to || undefined,
      date: filters.date || undefined,
      maxPrice,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/AeroBook.png" className="h-16" alt="AeroBook" />
            <span className="font-semibold text-lg">AeroBook</span>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <Link to="/">Home</Link>
            <Link
              to="/flights"
              className="text-blue-600 border-b-2 border-blue-600"
            >
              Flights
            </Link>
            <Link to="/bookings">Bookings</Link>
            <Link to="/reports">Reports</Link>
          </div>

          <div className="relative">
            {user ? (
              <>
                <button
                  onClick={() => setOpen(!open)}
                  className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-full"
                >
                  <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                    {user.userName?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-sm">{user.userName}</span>
                </button>

                {open && (
                  <div className="absolute right-0 top-12 w-48 bg-white border rounded shadow text-sm z-50">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/bookings"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      My Bookings
                    </Link>

                    {user.isAirlineOwner && (
                      <Link
                        to="/owner/dashboard"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        Owner Dashboard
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
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link
                  to="/register"
                  className="ml-3 bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        <aside className="w-72 bg-white rounded-xl shadow p-5 space-y-5">
          <h3 className="font-semibold text-lg">Search Filters</h3>

          <input
            className="w-full border px-3 py-2 rounded"
            placeholder="From"
            value={filters.from}
            onChange={(e) => setFilters({ ...filters, from: e.target.value })}
          />

          <input
            className="w-full border px-3 py-2 rounded"
            placeholder="To"
            value={filters.to}
            onChange={(e) => setFilters({ ...filters, to: e.target.value })}
          />

          <input
            type="date"
            className="w-full border px-3 py-2 rounded"
            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
          />

          <div>
            <p className="text-sm font-medium">
              Max Price: <span className="text-blue-600">₹{maxPrice}</span>
            </p>
            <input
              type="range"
              min="500"
              max="20000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <button
            onClick={applyFilters}
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Update Search
          </button>
        </aside>
        <main className="flex-1 space-y-4">
          <h2 className="text-xl font-semibold">
            Available Flights ({flights.length})
          </h2>

          {loading && <p className="text-gray-500">Loading flights...</p>}
          {!loading && flights.length === 0 && (
            <p className="text-gray-500">No flights found.</p>
          )}

          {!loading &&
            flights.map((flight) => (
              <div
                key={flight._id}
                className="bg-white rounded-xl shadow p-5 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">
                    {flight.airlineId.airlineName || "Unknown Airline"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Flight {flight.flightNumber}
                  </p>
                </div>

                <div>
                  <p className="font-semibold">{flight.departureTime}</p>
                  <p className="text-sm">{flight.from}</p>
                </div>

                <div>
                  <p className="font-semibold">{flight.arrivalTime}</p>
                  <p className="text-sm">{flight.to}</p>
                </div>

                <div className="text-right">
                  <p className="text-xl font-semibold text-blue-600">
                    ₹{flight.fare}
                  </p>
                  <Link
                    to={`/seats/${flight._id}`}
                    className="inline-block mt-2 bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    View Seats →
                  </Link>
                </div>
              </div>
            ))}
        </main>
      </div>
    </div>
  );
};

export default Flights;
