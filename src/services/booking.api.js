import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const createBookingApi = (payload) => {
  return axios.post(`${BASE_URL}/api/bookings/create-booking`, payload, {
    withCredentials: true,
  });
};

export const getUserBookingsApi = () => {
  return axios.get(`${BASE_URL}/api/bookings/get-bookings`, {
    withCredentials: true,
  });
};

export const cancelBookingApi = (bookingId) => {
  return axios.post(
    `${BASE_URL}/api/bookings/${bookingId}/cancel`,
    {},
    { withCredentials: true },
  );
};

export const getOwnerBookingsApi = () => {
  return axios.get(`${BASE_URL}/api/bookings/airline`, {
    withCredentials: true,
  });
};
