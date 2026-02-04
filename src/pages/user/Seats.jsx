import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import {
  getSeatStatusApi,
  getPublicFlightsApi,
} from "../../services/flight.api";

const Seats = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();

  const [flight, setFlight] = useState(null);
  const [lockedSeats, setLockedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  // Static seat layout (50 seats = 4x12 + 2)
  const seatLayout = ["A", "B", "C", "D"].flatMap((row) =>
    Array.from({ length: 6 }, (_, i) => `${row}${i + 1}`),
  );

  useEffect(() => {
    fetchFlightAndSeats();
  }, []);

  const fetchFlightAndSeats = async () => {
    try {
      setLoading(true);

      const flightRes = await getPublicFlightsApi({ flightId });
      const foundFlight =
        flightRes?.data?.data?.find((f) => f._id === flightId) ||
        flightRes?.data?.flights?.find((f) => f._id === flightId);

      if (!foundFlight) {
        toast.error("Flight not found");
        navigate("/flights");
        return;
      }

      setFlight(foundFlight);

      const seatRes = await getSeatStatusApi(flightId);
      setLockedSeats(seatRes?.data?.lockedSeats || []);
    } catch (err) {
      toast.error("Failed to load seat data");
      navigate("/flights");
    } finally {
      setLoading(false);
    }
  };

  const toggleSeat = (seat) => {
    if (lockedSeats.includes(seat)) return;

    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat],
    );
  };

  const handleCreateBooking = async () => {
    if (selectedSeats.length === 0) return;

    try {
      setCreating(true);

      const { data } = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/bookings/create-booking`,
        {
          flightId,
          seatNumbers: selectedSeats,
        },
        { withCredentials: true },
      );

      console.log("BOOKING RESPONSE 👉", data);

      const bookingId = data?.bookingId;

      if (!bookingId) {
        toast.error("Booking created but bookingId missing");
        return;
      }

      toast.success("Seats locked for 10 minutes");

      navigate(`/booking-review/${bookingId}`);
    } catch (err) {
      console.error("BOOKING ERROR 👉", err);
      toast.error(err?.response?.data?.message || "Booking failed");
    } finally {
      setCreating(false);
    }
  };
  if (loading || !flight) {
    return <div className="p-8">Loading seats...</div>;
  }

  const totalAmount = selectedSeats.length * flight.fare;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
          <div className="flex items-center gap-2">
            <img src="/AeroBook.png" className="h-10" />
            <span className="font-semibold">AeroBook</span>
          </div>
          <Link to="/flights" className="text-blue-600 text-sm">
            Back to Flights
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-1">Select Your Seats</h2>
          <p className="text-sm text-gray-500 mb-4">
            {flight.from} → {flight.to} • ₹{flight.fare} per seat
          </p>

          <div className="grid grid-cols-6 gap-3">
            {seatLayout.map((seat) => {
              const isLocked = lockedSeats.includes(seat);
              const isSelected = selectedSeats.includes(seat);

              return (
                <button
                  key={seat}
                  disabled={isLocked}
                  onClick={() => toggleSeat(seat)}
                  className={`h-10 w-10 rounded text-sm font-medium
                    ${
                      isLocked
                        ? "bg-red-400 text-white cursor-not-allowed"
                        : isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 hover:bg-gray-300"
                    }`}
                >
                  {seat}
                </button>
              );
            })}
          </div>

          <div className="flex gap-6 mt-6 text-sm">
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 bg-gray-200 rounded" /> Available
            </span>
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 bg-blue-600 rounded" /> Selected
            </span>
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 bg-red-400 rounded" /> Locked (10 min)
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h3 className="font-semibold mb-4">Booking Summary</h3>

          <p className="text-sm text-gray-500 mb-2">Selected Seats</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedSeats.length === 0 && (
              <span className="text-gray-400 text-sm">No seats selected</span>
            )}
            {selectedSeats.map((seat) => (
              <span
                key={seat}
                className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-sm"
              >
                {seat}
              </span>
            ))}
          </div>

          <div className="border-t pt-3 text-sm">
            <div className="flex justify-between">
              <span>Seat Price</span>
              <span>₹{flight.fare}</span>
            </div>
            <div className="flex justify-between font-semibold mt-2">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>

          <button
            disabled={selectedSeats.length === 0 || creating}
            onClick={handleCreateBooking}
            className="w-full mt-4 bg-blue-600 text-white py-2 rounded disabled:opacity-50"
          >
            {creating ? "Creating Booking..." : "Proceed to Booking Review →"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Seats;
