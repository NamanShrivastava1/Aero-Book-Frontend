import axios from "axios";

export const loginApi = async (email, password) => {
  return await axios.post(
    `${import.meta.env.VITE_API_BASE_URL}/api/users/login`,
    { email, password },
    { withCredentials: true },
  );
};

export const registerApi = async (
  userName,
  email,
  phone,
  password,
  address,
  airlineOwnerSecret,
) => {
  return await axios.post(
    `${import.meta.env.VITE_API_BASE_URL}/api/users/register`,
    { userName, email, phone, password, address, airlineOwnerSecret },
    { withCredentials: true },
  );
};

export const fetchProfileApi = async () => {
  return await axios.get(
    `${import.meta.env.VITE_API_BASE_URL}/api/users/profile`,
    { withCredentials: true },
  );
};

export const logoutApi = async () => {
  return await axios.post(
    `${import.meta.env.VITE_API_BASE_URL}/api/users/logout`,
    {},
    { withCredentials: true },
  );
};
