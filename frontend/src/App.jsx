import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute   from "./components/PrivateRoute";
import Navbar         from "./components/Navbar";
import Footer         from "./components/Footer";
import Home           from "./pages/Home";
import Login          from "./pages/Login";
import Signup         from "./pages/Signup";
import RoutesPage     from "./pages/Routes";
import Booking        from "./pages/Booking";
import Seats          from "./pages/Seats";
import Payment        from "./pages/Payment";
import About          from "./pages/About";
import Contact        from "./pages/Contact";
import Admin          from "./pages/Admin";
import MyBookings     from "./pages/MyBookings";
import Profile        from "./pages/Profile";
import "./App.css";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="site-bg" />
        <Navbar />
        <Routes>
          {/* Public */}
          <Route path="/"        element={<Home />} />
          <Route path="/routes"  element={<RoutesPage />} />
          <Route path="/about"   element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login"   element={<Login />} />
          <Route path="/signup"  element={<Signup />} />

          {/* Protected — logged-in users */}
          <Route path="/booking"     element={<PrivateRoute><Booking /></PrivateRoute>} />
          <Route path="/seats"       element={<PrivateRoute><Seats /></PrivateRoute>} />
          <Route path="/payment"     element={<PrivateRoute><Payment /></PrivateRoute>} />
          <Route path="/my-bookings" element={<PrivateRoute><MyBookings /></PrivateRoute>} />
          <Route path="/profile"     element={<PrivateRoute><Profile /></PrivateRoute>} />

          {/* Admin only */}
          <Route path="/admin" element={<PrivateRoute adminOnly><Admin /></PrivateRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
