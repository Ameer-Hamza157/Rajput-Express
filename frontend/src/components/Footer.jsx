
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.brand}>
          <span style={styles.brandName}>🚍 Rajput Express</span>
          <p style={styles.tagline}>Premium bus travel across Pakistan</p>
        </div>

        <div style={styles.cols}>
          <div>
            <p style={styles.colHead}>Navigate</p>
            <Link to="/"        style={styles.footLink}>Home</Link>
            <Link to="/routes"  style={styles.footLink}>Routes</Link>
            <Link to="/about"   style={styles.footLink}>About</Link>
            <Link to="/contact" style={styles.footLink}>Contact</Link>
          </div>
          <div>
            <p style={styles.colHead}>Travel</p>
            <Link to="/routes"  style={styles.footLink}>Browse Routes</Link>
            <Link to="/booking" style={styles.footLink}>Book Ticket</Link>
            <Link to="/profile" style={styles.footLink}>My Bookings</Link>
          </div>
          <div>
            <p style={styles.colHead}>Contact</p>
            <span style={styles.footText}>📞 +92-3250656770</span>
            <span style={styles.footText}>✉️ info@rajputexpress.com</span>
            <span style={styles.footText}>📍 Sahiwal, Punjab</span>
          </div>
        </div>
      </div>

      <div style={styles.bottom}>
        <hr style={{ borderColor: "rgba(201,168,76,0.12)", margin: 0 }} />
        <p style={{ ...styles.footText, textAlign: "center", paddingTop: 20 }}>
          © {new Date().getFullYear()} Rajput Express. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    borderTop: "1px solid rgba(201,168,76,0.12)",
    background: "#0a0a0f",
    padding: "48px 32px 28px",
    marginTop: "auto",
  },
  inner: {
    maxWidth: 1200,
    margin: "0 auto",
    display: "flex",
    gap: 48,
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 40,
  },
  brand: { maxWidth: 220 },
  brandName: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "1.25rem",
    fontWeight: 600,
    color: "#c9a84c",
  },
  tagline: {
    color: "#8b8aa0",
    fontSize: "0.85rem",
    marginTop: 8,
    lineHeight: 1.5,
  },
  cols: { display: "flex", gap: 48, flexWrap: "wrap" },
  colHead: {
    color: "#e8e6f0",
    fontWeight: 600,
    fontSize: "0.85rem",
    letterSpacing: "0.8px",
    textTransform: "uppercase",
    marginBottom: 14,
  },
  footLink: {
    display: "block",
    color: "#8b8aa0",
    textDecoration: "none",
    fontSize: "0.88rem",
    marginBottom: 8,
    transition: "color 0.2s",
  },
  footText: {
    display: "block",
    color: "#8b8aa0",
    fontSize: "0.85rem",
    marginBottom: 8,
  },
  bottom: { maxWidth: 1200, margin: "0 auto" },
};