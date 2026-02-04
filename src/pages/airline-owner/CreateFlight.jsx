import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createFlightApi } from "../../services/flight.api";
import { AppContext } from "../../context/AuthContext";

const CreateFlight = () => {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    flightNumber: "",
    from: "",
    to: "",
    date: "",
    departureTime: "",
    arrivalTime: "",
    fare: "",
    totalSeats: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await createFlightApi({
        ...form,
        fare: Number(form.fare),
        totalSeats: Number(form.totalSeats),
      });
      toast.success("Flight created successfully");
      navigate("/owner/flights");
    } catch {
      toast.error("Failed to create flight");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/AeroBook.png" className="h-16" />
            <span className="font-semibold text-lg">AeroBook</span>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <Link to="/owner/dashboard">Dashboard</Link>
            <Link to="/owner/flights" className="font-medium text-blue-600">
              Flights
            </Link>
            <button onClick={logout} className="text-red-600">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-6">Create New Flight</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow space-y-6"
        >
          <div className="grid grid-cols-2 gap-4">
            <input
              name="flightNumber"
              placeholder="Flight Number"
              onChange={handleChange}
              required
              className="border px-3 py-2 rounded"
            />

            <input
              type="date"
              name="date"
              onChange={handleChange}
              required
              className="border px-3 py-2 rounded"
            />

            <input
              name="from"
              placeholder="From (City)"
              onChange={handleChange}
              required
              className="border px-3 py-2 rounded"
            />

            <input
              name="to"
              placeholder="To (City)"
              onChange={handleChange}
              required
              className="border px-3 py-2 rounded"
            />

            <input
              name="departureTime"
              placeholder="Departure Time"
              onChange={handleChange}
              required
              className="border px-3 py-2 rounded"
            />

            <input
              name="arrivalTime"
              placeholder="Arrival Time"
              onChange={handleChange}
              required
              className="border px-3 py-2 rounded"
            />

            <input
              type="number"
              name="fare"
              placeholder="Fare"
              onChange={handleChange}
              required
              className="border px-3 py-2 rounded"
            />

            <input
              type="number"
              name="totalSeats"
              placeholder="Total Seats"
              onChange={handleChange}
              required
              className="border px-3 py-2 rounded"
            />
          </div>

          <div className="flex gap-4">
            <button
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded"
            >
              {loading ? "Creating..." : "Create Flight"}
            </button>

            <Link
              to="/owner/flights"
              className="border px-6 py-2 rounded"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFlight;
