import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { bookingAPI } from "../api";
import { useAuth } from "../context/AuthContext";

export default function Payment() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { user }  = useAuth();
  const route     = location.state?.route;
  const date      = location.state?.date;
  const depTime   = location.state?.departureTime;
  const seats     = location.state?.seats || [];

  const [form, setForm]     = useState({ card:"", name:"", expiry:"", cvv:"" });
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const upd = k => e => setForm({ ...form, [k]: e.target.value });

  const price = route?.price?.economy || 1200;
  const total = seats.length * price;

  const handlePay = async () => {
    if (!form.card || !form.name || !form.expiry || !form.cvv)
      return setError("Please fill all card details");
    setLoading(true); setError("");
    try {
      const res = await bookingAPI.create({
        routeId: route._id, journeyDate: date, departureTime: depTime,
        seats, coachClass: route.coachClass,
        passengers: seats.map((s, i) => ({ name: user.name, seatNo: s, age: 25 })),
        baseFare: price, paymentMethod: "card",
      });
      setBooking(res.data.booking);
    } catch (err) {
      setError(err.response?.data?.message || "Payment failed. Please try again.");
    } finally { setLoading(false); }
  };

  if (booking) {
    return (
      <div className="auth-wrapper">
        <div className="glass-box" style={{ textAlign:"center", maxWidth:520 }}>
          <div style={{ fontSize:64, marginBottom:20 }}>✅</div>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:38, marginBottom:10 }}>Booking Confirmed!</h2>
          <p style={{ marginBottom:8 }}>Your seats have been reserved.</p>
          <p style={{ fontSize:13, marginBottom:36, color:"var(--silver-4)" }}>E-ticket saved to My Trips.</p>
          <div className="gold-divider" />
          <div style={{ textAlign:"left", padding:"8px 0" }}>
            {[
              ["Booking ID", booking.bookingId],
              ["Route",      `${booking.route?.from} → ${booking.route?.to}`],
              ["Coach",      booking.coachClass],
              ["Date",       new Date(booking.journeyDate).toDateString()],
              ["Seats",      booking.seats.join(", ")],
              ["Total Paid", `PKR ${booking.fare.totalAmount.toLocaleString()}`],
            ].map(([k,v]) => (
              <div className="order-line" key={k}><span>{k}</span><span>{v}</span></div>
            ))}
          </div>
          <div style={{ display:"flex", gap:12, marginTop:16 }}>
            <button className="btn-outline" style={{ flex:1, justifyContent:"center" }}
              onClick={() => navigate("/my-bookings")}>My Trips</button>
            <button className="btn-primary" style={{ flex:1, justifyContent:"center" }}
              onClick={() => navigate("/routes")}>Book Again</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">Step 3 of 3</span>
        <h1>Secure Payment</h1>
        <p>Your payment is encrypted with 256-bit SSL security.</p>
      </div>
      <div className="booking-steps">
        <div className="step active" /><div className="step active" /><div className="step active" />
      </div>

      {error && (
        <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)",
          color:"#ef4444", borderRadius:"var(--radius-sm)", padding:16, marginBottom:24 }}>{error}</div>
      )}

      <div className="payment-grid">
        <div className="glass-box" style={{ maxWidth:"100%" }}>
          <span className="box-eyebrow">💳 Card Details</span>
          <h2 style={{ fontSize:28, marginBottom:8 }}>Payment Info</h2>
          <span className="box-sub">Enter your card details to complete booking</span>

          <div className="form-group">
            <label>Card Number</label>
            <input className="form-input" placeholder="1234  5678  9012  3456"
              maxLength={19} value={form.card} onChange={upd("card")} />
          </div>
          <div className="form-group">
            <label>Name on Card</label>
            <input className="form-input" placeholder="Ali Rajput" value={form.name} onChange={upd("name")} />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            <div className="form-group">
              <label>Expiry Date</label>
              <input className="form-input" placeholder="MM / YY" value={form.expiry} onChange={upd("expiry")} />
            </div>
            <div className="form-group">
              <label>CVV</label>
              <input className="form-input" placeholder="•••" maxLength={3} value={form.cvv} onChange={upd("cvv")} />
            </div>
          </div>

          <button className="btn-primary" style={{ width:"100%", justifyContent:"center", padding:"15px", opacity: loading ? 0.7 : 1 }}
            onClick={handlePay} disabled={loading}>
            {loading ? "Processing…" : `Pay PKR ${total.toLocaleString()} Securely →`}
          </button>
          <p style={{ textAlign:"center", marginTop:16, fontSize:12, color:"var(--silver-4)" }}>
            🔒 &nbsp; 256-bit SSL &nbsp;·&nbsp; PCI DSS Compliant
          </p>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="divider" style={{ margin:"16px 0" }} />
          {[
            ["Route",    `${route?.from} → ${route?.to}`],
            ["Coach",    route?.coachClass],
            ["Date",     date],
            ["Time",     depTime],
            ["Seats",    `${seats.join(", ")} (×${seats.length})`],
            ["Subtotal", `PKR ${total.toLocaleString()}`],
          ].map(([k,v]) => (
            <div className="order-line" key={k}><span>{k}</span><span>{v}</span></div>
          ))}
          <div className="order-line"><span>Total</span><span>PKR {total.toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  );
}
