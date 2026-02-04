import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  loginApi,
  fetchProfileApi,
  logoutApi,
  registerApi,
} from "../services/auth.api";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const { data } = await loginApi(email, password);
      setUser(data.user);
      toast.success("Login successful");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    userName,
    email,
    phone,
    password,
    address,
    airlineOwnerSecret,
  ) => {
    try {
      setLoading(true);
      await registerApi(
        userName,
        email,
        phone,
        password,
        address,
        airlineOwnerSecret,
      );
      toast.success("Registration successful");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Registration failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const { data } = await fetchProfileApi();
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false); // ✅ only here
    }
  };

  const logout = async () => {
    try {
      await logoutApi();
      setUser(null);
      toast.success("Logged out");
    } catch {
      toast.error("Logout failed");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <AppContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AppContext.Provider>
  );
};
