import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppProvider } from "./context/AuthContext.jsx";
import { FlightProvider } from "./context/FlightContext.jsx";
import { BookingProvider } from "./context/BookingContext.jsx";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <FlightProvider>
          <BookingProvider>
            <App />
          </BookingProvider>
        </FlightProvider>
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
);
