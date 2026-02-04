import axios from "axios";

// PUBLIC

// Passenger – search flights
export const getPublicFlightsApi = (params) => {
  return axios.get(
    `${import.meta.env.VITE_API_BASE_URL}/api/flights/public-flights`,
    {
      params,
      withCredentials: true,
    },
  );
};

// Seat status for a flight
export const getSeatStatusApi = (flightId) => {
  return axios.get(
    `${import.meta.env.VITE_API_BASE_URL}/api/flights/${flightId}/seat-status`,
    {
      withCredentials: true,
    },
  );
};

// OWNER

export const getOwnerFlightsApi = () => {
  return axios.get(
    `${import.meta.env.VITE_API_BASE_URL}/api/flights/get-flights`,
    {
      withCredentials: true,
    },
  );
};

export const createFlightApi = (payload) => {
  return axios.post(
    `${import.meta.env.VITE_API_BASE_URL}/api/flights/create-flight`,
    payload,
    { withCredentials: true },
  );
};

export const updateFlightApi = (flightId, payload) => {
  return axios.patch(
    `${import.meta.env.VITE_API_BASE_URL}/api/flights/update-flight/${flightId}`,
    payload,
    {
      withCredentials: true,
    },
  );
};

export const deleteFlightApi = (flightId) => {
  return axios.delete(
    `${import.meta.env.VITE_API_BASE_URL}/api/flights/delete-flight/${flightId}`,
    {
      withCredentials: true,
    },
  );
};
