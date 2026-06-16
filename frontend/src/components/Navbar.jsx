import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { pathname }     = useLocation();
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const a = p => pathname === p ? "nav-active" : "";

  return (
    <nav className="glass-nav">
      <Link to="/" className="nav-brand">
        <div className="nav-brand-icon">🚍</div>
        <div className="nav-brand-text">
          <span className="nav-brand-name">Rajput Express</span>
          <span className="nav-brand-sub">Premium Travel</span>
        </div>
      </Link>

      <div className="nav-links">
        <Link to="/"        className={a("/")}>Home</Link>
        <Link to="/routes"  className={a("/routes")}>Routes</Link>
        <Link to="/about"   className={a("/about")}>About</Link>
        <Link to="/contact" className={a("/contact")}>Contact</Link>

        {user ? (
          <>
            <Link to="/my-bookings" className={a("/my-bookings")}>My Trips</Link>
            <Link to="/profile"     className={a("/profile")} style={{ color:"var(--gold)" }}>
              👤 {user.name.split(" ")[0]}
            </Link>
            {user.role === "admin" && (
              <Link to="/admin" className={a("/admin")} style={{ color:"var(--gold)" }}>Admin</Link>
            )}
            <button onClick={() => { logout(); navigate("/"); }}
              style={{ background:"none", border:"1px solid var(--border-silver)",
                color:"var(--silver-3)", padding:"9px 18px", borderRadius:"var(--radius-sm)",
                fontSize:13.5, cursor:"pointer", fontFamily:"var(--font-body)",
                transition:"all .2s" }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login"  className={a("/login")}>Sign In</Link>
            <Link to="/signup" className="nav-cta">Book Now ✦</Link>
          </>
        )}
      </div>
    </nav>
  );
}
