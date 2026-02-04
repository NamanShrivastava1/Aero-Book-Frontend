import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

const BookingReview = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bookingId) {
      navigate("/flights", { replace: true });
      return;
    }

    const fetchBooking = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/bookings/get-bookings`,
          { withCredentials: true },
        );

        const foundBooking = data?.bookings?.find((b) => b._id === bookingId);

        if (!foundBooking) {
          toast.error("Booking not found");
          navigate("/flights", { replace: true });
          return;
        }

        setBooking(foundBooking);
      } catch (err) {
        toast.error("Failed to load booking");
        navigate("/flights", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId, navigate]);

  if (loading) return <div className="p-8">Loading booking...</div>;
  if (!booking) return null;

  const { flight, seats, totalAmount } = booking;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
          <h1 className="font-semibold text-lg">AeroBook</h1>
          <Link to="/flights" className="text-blue-600 text-sm">
            Flights
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Review and Pay</h2>

          <p className="font-medium">
            {flight.from} → {flight.to}
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Flight {flight.flightNumber}
          </p>

          <p className="text-sm font-medium mb-2">Selected Seats</p>
          <div className="flex gap-2 flex-wrap">
            {seats.map((seat) => (
              <span
                key={seat}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded"
              >
                {seat}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow h-fit">
          <h3 className="font-semibold mb-4">Fare Summary</h3>

          <div className="flex justify-between text-sm mb-2">
            <span>Seat price</span>
            <span>₹{flight.fare}</span>
          </div>

          <div className="flex justify-between text-sm mb-2">
            <span>Seats</span>
            <span>{seats.length}</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>₹{totalAmount}</span>
          </div>

          <button
            onClick={() => navigate(`/payment/${bookingId}`)}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg"
          >
            Continue to Payment →
          </button>

          <p className="text-xs text-gray-400 mt-3">
            Seats are locked for 10 minutes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingReview;
