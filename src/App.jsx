import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import Home from "./pages/user/Home";
import Profile from "./pages/user/Profile";
import Flights from "./pages/user/Flights";
import OwnerDashboard from "./pages/airline-owner/OwnerDashboard";
import OwnerRoute from "./routes/OwnerRoute";
import OwnerFlights from "./pages/airline-owner/OwnerFlights";
import CreateFlight from "./pages/airline-owner/CreateFlight";
import UpdateFlight from "./pages/airline-owner/UpdateFlight";
import Seats from "./pages/user/Seats";
import BookingReview from "./pages/user/BoookingReview";

const App = () => {
  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/seats/:flightId" element={<Seats />} />
        <Route path="/booking-review/:bookingId" element={<BookingReview />} />
        <Route
          path="/owner/dashboard"
          element={
            <OwnerRoute>
              <OwnerDashboard />
            </OwnerRoute>
          }
        />
        <Route
          path="/owner/flights"
          element={
            <OwnerRoute>
              <OwnerFlights />
            </OwnerRoute>
          }
        />
        <Route
          path="/owner/create-flight"
          element={
            <OwnerRoute>
              <CreateFlight />
            </OwnerRoute>
          }
        />
        <Route
          path="/owner/update-flight/:flightId"
          element={
            <OwnerRoute>
              <UpdateFlight />
            </OwnerRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
