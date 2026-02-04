import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import {
  getPublicFlightsApi,
  getSeatStatusApi,
  getOwnerFlightsApi,
} from "../services/flight.api";

const FlightContext = createContext();

export const FlightProvider = ({ children }) => {
  const [flights, setFlights] = useState([]);
  const [seatStatus, setSeatStatus] = useState([]);
  const [loading, setLoading] = useState(false);

  // Passenger
  const fetchPublicFlights = async (filters) => {
    try {
      setLoading(true);
      const { data } = await getPublicFlightsApi(filters);
      const flightsList = data?.data || data?.flights || [];
      setFlights(Array.isArray(flightsList) ? flightsList : []);
      toast.success("Flights fetched successfully");
    } catch (err) {
      toast.error("Failed to fetch flights");
      setFlights([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchSeatStatus = async (flightId) => {
    try {
      const { data } = await getSeatStatusApi(flightId);
      toast.success("Seat status fetched successfully");
      setSeatStatus(data.seats);
    } catch (err) {
      toast.error("Failed to fetch seat status");
    }
  };

  // Owner
  const fetchOwnerFlights = async () => {
    try {
      setLoading(true);
      const { data } = await getOwnerFlightsApi();
      const flightsList = data?.data || [];
      setFlights(Array.isArray(flightsList) ? flightsList : []);

      toast.success("Owner flights fetched successfully");
    } catch (err) {
      toast.error("Failed to fetch owner flights");
      setFlights([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FlightContext.Provider
      value={{
        flights,
        seatStatus,
        loading,
        fetchPublicFlights,
        fetchSeatStatus,
        fetchOwnerFlights,
      }}
    >
      {children}
    </FlightContext.Provider>
  );
};

export const useFlights = () => useContext(FlightContext);
