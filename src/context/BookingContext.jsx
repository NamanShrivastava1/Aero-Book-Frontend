import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import {
  createBookingApi,
  getUserBookingsApi,
  cancelBookingApi,
  getOwnerBookingsApi,
} from "../services/booking.api";

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [ownerBookings, setOwnerBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const createBooking = async (payload) => {
    try {
      setLoading(true);
      const { data } = await createBookingApi(payload);
      toast.success("Booking created successfully");
      return data.booking;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Booking failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchUserBookings = async () => {
    try {
      setLoading(true);
      const { data } = await getUserBookingsApi();
      setBookings(data.bookings || []);
    } catch {
      toast.error("Failed to load bookings");
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingId) => {
    try {
      setLoading(true);
      await cancelBookingApi(bookingId);
      toast.success("Booking cancelled");

      setBookings((prev) =>
        prev.map((b) =>
          b._id === bookingId ? { ...b, status: "CANCELLED" } : b,
        ),
      );
    } catch (err) {
      toast.error(err?.response?.data?.message || "Cancel failed");
    } finally {
      setLoading(false);
    }
  };

  const fetchOwnerBookings = async () => {
    try {
      setLoading(true);
      const { data } = await getOwnerBookingsApi();
      setOwnerBookings(data.bookings || []);
    } catch {
      toast.error("Failed to load owner bookings");
      setOwnerBookings([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        ownerBookings,
        loading,
        createBooking,
        fetchUserBookings,
        cancelBooking,
        fetchOwnerBookings,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookings = () => useContext(BookingContext);
