import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userName: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    airlineOwnerSecret: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const { register, loading } = useContext(AppContext);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.userName || !form.email || !form.password) return;
    try {
      await register(
        form.userName,
        form.email,
        form.phone,
        form.password,
        form.address,
        form.airlineOwnerSecret,
      );

      navigate("/login");
    } catch (error) {
      console.log("Registration error:", error);
    } finally {
      setForm({
        userName: "",
        email: "",
        phone: "",
        password: "",
        address: "",
        airlineOwnerSecret: "",
      });
    }

    console.log(form);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/AeroBook.png" alt="AeroBook" className="h-16" />
            <span className="font-semibold text-lg">Aero Book</span>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <Link to="/" className="text-gray-700">
              Home
            </Link>
            <Link to="/bookings" className="text-gray-700">
              Bookings
            </Link>
            <Link
              to="/login"
              className="bg-blue-600 text-white px-4 py-2 rounded-md"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex justify-center px-4 py-10">
        <div className="w-full max-w-4xl">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold">Create Your Account</h1>
              <p className="text-gray-500 mt-1">
                Join our Global Aviation network today
              </p>
            </div>

            <div className="mt-4 md:mt-0 bg-gray-100 px-4 py-2 rounded-md text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 font-medium">
                Log in
              </Link>
            </div>
          </div>

          <form
            onSubmit={submitHandler}
            className="bg-white rounded-xl shadow p-8 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium">Username</label>
                <input
                  name="userName"
                  value={form.userName}
                  onChange={handleChange}
                  placeholder="Choose a username"
                  className="input"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="email@airline.com"
                  className="input"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Address</label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter your full residential address"
                  className="input"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Phone</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 234 567 8901"
                  className="input"
                />
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-medium flex items-center gap-2">
                Airline Owner Access
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Enter secret code if you are an airline partner (Optional)
              </p>

              <input
                name="airlineOwnerSecret"
                value={form.airlineOwnerSecret}
                onChange={handleChange}
                placeholder="Airline Owner Secret"
                className="input mt-3 max-w-md"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 transition"
            >
              Create My Account
            </button>
            <p className="text-xs text-gray-500 text-center">
              By clicking "Create My Account", you agree to our{" "}
              <span className="text-blue-600">Terms of Service</span> and{" "}
              <span className="text-blue-600">Privacy Policy</span>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
