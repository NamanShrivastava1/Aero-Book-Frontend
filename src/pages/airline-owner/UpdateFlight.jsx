import { useEffect, useState, useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { updateFlightApi } from "../../services/flight.api";
import { useFlights } from "../../context/FlightContext";
import { AppContext } from "../../context/AuthContext";

const UpdateFlight = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const { flights } = useFlights();
  const { logout } = useContext(AppContext);

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const flight = flights.find((f) => f._id === flightId);
    if (flight) {
      setForm({
        flightNumber: flight.flightNumber,
        from: flight.from,
        to: flight.to,
        date: flight.date,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        fare: flight.fare,
        totalSeats: flight.totalSeats,
      });
    }
  }, [flightId, flights]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await updateFlightApi(flightId, {
        ...form,
        fare: Number(form.fare),
        totalSeats: Number(form.totalSeats),
      });
      toast.success("Flight updated successfully");
      navigate("/owner/flights");
    } catch {
      toast.error("Failed to update flight");
    } finally {
      setLoading(false);
    }
  };

  if (!form) return null;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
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
        <h1 className="text-2xl font-semibold mb-6">Update Flight</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow space-y-6"
        >
          <div className="grid grid-cols-2 gap-4">
            {Object.keys(form).map((key) => (
              <input
                key={key}
                name={key}
                value={form[key]}
                onChange={handleChange}
                className="border px-3 py-2 rounded"
              />
            ))}
          </div>

          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded">
              {loading ? "Updating..." : "Update Flight"}
            </button>

            <Link to="/owner/flights" className="border px-6 py-2 rounded">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateFlight;
