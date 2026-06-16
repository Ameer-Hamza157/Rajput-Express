import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { bookingAPI } from "../api";

export default function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    bookingAPI.getMyBookings()
      .then(res => setBookings(res.data.bookings))
      .catch(() => setError("Could not load bookings."))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this booking? Refund in 3–5 days.")) return;
    setCancelling(id);
    try {
      await bookingAPI.cancel(id, "Cancelled by passenger");
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status: "cancelled" } : b));
    } catch (err) {
      alert(err.response?.data?.message || "Cancellation failed.");
    } finally { setCancelling(null); }
  };

  const statusStyle = {
    confirmed: { background:"var(--green-dim)", color:"var(--green)", border:"1px solid rgba(34,197,94,0.25)" },
    pending:   { background:"var(--gold-dim)",  color:"var(--gold)",  border:"1px solid var(--border-gold)"  },
    cancelled: { background:"rgba(239,68,68,0.08)", color:"#ef4444", border:"1px solid rgba(239,68,68,0.22)" },
    completed: { background:"var(--royal-dim)", color:"#7aa0ff",     border:"1px solid var(--border-royal)"  },
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">Passenger Account</span>
        <h1>My Trips</h1>
        <p>View and manage all your bookings.</p>
      </div>

      {loading && (
        <div style={{ textAlign:"center", padding:"60px 0", color:"var(--gold)",
          fontFamily:"var(--font-display)", fontSize:22 }}>Loading your trips…</div>
      )}
      {error && (
        <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)",
          color:"#ef4444", borderRadius:"var(--radius-sm)", padding:16, marginBottom:24 }}>{error}</div>
      )}
      {!loading && bookings.length === 0 && !error && (
        <div style={{ textAlign:"center", padding:"80px 0" }}>
          <div style={{ fontSize:64, marginBottom:20 }}>🎫</div>
          <h3 style={{ fontFamily:"var(--font-display)", fontSize:28, marginBottom:12 }}>No bookings yet</h3>
          <p style={{ marginBottom:32 }}>You haven't booked any trips yet.</p>
          <button className="btn-primary" onClick={() => navigate("/routes")}>Explore Routes →</button>
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {bookings.map(b => (
          <div key={b._id} className="glass-card" style={{ cursor:"default" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
                  <span style={{ fontFamily:"var(--font-display)", fontSize:22, fontWeight:700, color:"var(--gold)" }}>
                    {b.bookingId}
                  </span>
                  <span style={{ fontSize:11, fontWeight:700, padding:"3px 12px", borderRadius:20,
                    letterSpacing:0.5, ...statusStyle[b.status] }}>
                    {b.status.toUpperCase()}
                  </span>
                </div>
                <div style={{ fontFamily:"var(--font-display)", fontSize:20, fontWeight:600, marginBottom:6 }}>
                  {b.route?.from} → {b.route?.to}
                </div>
                <div style={{ display:"flex", gap:20, flexWrap:"wrap", fontSize:13, color:"var(--silver-3)" }}>
                  <span>📅 {new Date(b.journeyDate).toDateString()}</span>
                  <span>⏱ {b.departureTime}</span>
                  <span>💺 Seats: {b.seats.join(", ")}</span>
                  <span>🚍 {b.coachClass}</span>
                </div>
              </div>

              <div style={{ textAlign:"right" }}>
                <div style={{ fontFamily:"var(--font-display)", fontSize:28, fontWeight:700, color:"var(--silver)", marginBottom:8 }}>
                  PKR {b.fare.totalAmount.toLocaleString()}
                </div>
                <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
                  {b.status === "confirmed" && (
                    <button className="btn-danger"
                      style={{ fontSize:13, padding:"8px 18px", opacity: cancelling === b._id ? 0.6 : 1 }}
                      onClick={() => handleCancel(b._id)}
                      disabled={cancelling === b._id}>
                      {cancelling === b._id ? "Cancelling…" : "Cancel"}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {b.status === "cancelled" && b.cancellation?.refundStatus && (
              <div style={{ marginTop:16, padding:"10px 16px", background:"rgba(239,68,68,0.06)",
                border:"1px solid rgba(239,68,68,0.15)", borderRadius:"var(--radius-sm)",
                fontSize:13, color:"#ef4444" }}>
                Refund status: <strong>{b.cancellation.refundStatus}</strong> · Cancelled on {new Date(b.cancellation.cancelledAt).toDateString()}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
