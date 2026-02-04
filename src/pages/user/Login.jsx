import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { login, loading } = useContext(AppContext);

  const loginHandler = async (e) => {
    e.preventDefault();

    if (!email || !password) return;

    try {
      await login(email, password);
      navigate("/");
    } catch (error) {
      console.log("Login error:", error);
    } finally {
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <nav className="w-full bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/AeroBook.png" alt="AeroBook" className="h-16 w-auto" />
            <span className="font-semibold text-lg">Aero Book</span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm">
            <Link to="#" className="text-gray-700 hover:text-black">
              Book Flight
            </Link>
            <Link to="#" className="text-gray-700 hover:text-black">
              Manage
            </Link>
            <Link to="#" className="text-gray-700 hover:text-black">
              Support
            </Link>
            <Link
              to="/register"
              className="bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
          <div className="flex justify-center mb-4">
            <img src="/AeroBook.png" alt="AeroBook" className="h-24 w-auto" />
          </div>

          <h2 className="text-2xl font-semibold text-center">Welcome Back</h2>
          <p className="text-gray-500 text-sm text-center mt-1">
            Enter your credentials to access your booking portal
          </p>

          <form className="mt-6 space-y-5" onSubmit={loginHandler}>
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@airline.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Password
                </label>
                <span className="text-sm text-blue-600 cursor-pointer">
                  Forgot?
                </span>
              </div>

              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 pr-10 focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400"
                >
                  <i
                    className={showPassword ? "ri-eye-off-line" : "ri-eye-line"}
                  />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="rounded" />
              Remember me on this device
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 text-white py-2.5 rounded-md font-medium hover:bg-blue-800 transition disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login to Account"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-medium">
              Create an account
            </Link>
          </div>
        </div>
      </div>
      <footer className="text-center text-xs text-gray-500 py-4">
        © 2026 AeroBook. All rights reserved.
      </footer>
    </div>
  );
};

export default Login;
