import { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { seatAPI } from "../api";

export default function Seats() {
  const navigate = useNavigate();
  const location = useLocation();
  const route    = location.state?.route;
  const date     = location.state?.date || new Date().toISOString().split("T")[0];
  const depTime  = location.state?.departureTime || route?.schedules?.[0]?.departureTime || "08:00 AM";

  const [seatMap,   setSeatMap]   = useState(null);
  const [selected,  setSelected]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [countdown, setCountdown] = useState(null);

  const fetchSeats = useCallback(async () => {
    if (!route?._id) return;
    try {
      const res = await seatAPI.getSeatMap(route._id, date, depTime);
      setSeatMap(res.data.seatMap);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [route, date, depTime]);

  useEffect(() => { fetchSeats(); }, [fetchSeats]);
  useEffect(() => { if (!route) navigate("/routes"); }, [route, navigate]);

  // Countdown timer
  useEffect(() => {
    if (countdown === null || countdown <= 0) return;
    const id = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(id);
  }, [countdown]);

  const getStatus = n => {
    if (!seatMap) return "available";
    return seatMap.seats.find(x => x.seatNo === n)?.status || "available";
  };

  const toggle = n => {
    if (getStatus(n) !== "available") return;
    setSelected(p => p.includes(n) ? p.filter(x => x !== n) : [...p, n]);
  };

  const cls = n => {
    const st = getStatus(n);
    if (st === "booked" || st === "reserved") return "seat booked";
    if (selected.includes(n)) return "seat active";
    return "seat";
  };

  const handleProceed = async () => {
    if (!selected.length) return;
    try {
      await seatAPI.reserveSeats({ routeId: route._id, date, departureTime: depTime, seats: selected });
      setCountdown(600);
      navigate("/payment", { state: { route, date, departureTime: depTime, seats: selected } });
    } catch (err) {
      alert(err.response?.data?.message || "Could not reserve seats. Try again.");
    }
  };

  const price = route?.price?.economy || 1200;
  const seats = Array.from({ length: route?.totalSeats || 40 }, (_, i) => i + 1);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">Step 2 of 3</span>
        <h1>Select Your Seats</h1>
        <p>{route?.from} → {route?.to} &nbsp;·&nbsp; {route?.coachClass} &nbsp;·&nbsp; {depTime} &nbsp;·&nbsp; {date}</p>
      </div>

      <div className="booking-steps">
        <div className="step active" /><div className="step active" /><div className="step" />
      </div>

      {countdown !== null && countdown > 0 && (
        <div style={{ background:"var(--gold-dim)", border:"1px solid var(--border-gold)",
          color:"var(--gold)", borderRadius:"var(--radius-sm)", padding:"12px 20px",
          marginBottom:24, fontSize:14, fontWeight:600 }}>
          ⏱ Seats held for {Math.floor(countdown/60)}:{String(countdown%60).padStart(2,"0")}
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:28 }}>
        <div className="bus-visual">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:22 }}>Bus Cabin</h3>
            <span className="badge badge-gold" style={{ fontSize:10 }}>
              {route?.coachClass} · {route?.totalSeats || 40} Seats
            </span>
          </div>
          <div className="gold-divider" style={{ margin:"18px 0" }} />
          <div style={{ textAlign:"right", fontSize:12, color:"var(--silver-4)", marginBottom:12, fontWeight:500 }}>
            Front of Bus / Driver 🚍
          </div>
          {loading ? (
            <div style={{ textAlign:"center", padding:"40px 0", color:"var(--gold)" }}>Loading seat map…</div>
          ) : (
            <div className="bus-layout">
              {seats.map(s => <button key={s} className={cls(s)} onClick={() => toggle(s)}>{s}</button>)}
            </div>
          )}
          <div className="seat-legend">
            <span><span className="legend-dot" style={{ background:"rgba(10,15,28,0.6)", border:"1px solid var(--border-silver)" }} /> Available</span>
            <span><span className="legend-dot" style={{ background:"var(--green-dim)", border:"1px solid var(--green)" }} /> Selected</span>
            <span><span className="legend-dot" style={{ background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.22)" }} /> Unavailable</span>
          </div>
        </div>

        <div className="order-summary">
          <h3>Your Selection</h3>
          <div className="divider" style={{ margin:"16px 0" }} />
          {selected.length === 0 ? (
            <p style={{ textAlign:"center", padding:"32px 0", fontSize:14 }}>
              No seats selected yet.<br />
              <span style={{ fontSize:12, color:"var(--silver-4)" }}>Click a seat above</span>
            </p>
          ) : (
            <>
              {selected.map(s => (
                <div className="order-line" key={s}>
                  <span>Seat {s}</span>
                  <span style={{ color:"var(--gold)" }}>PKR {price.toLocaleString()}</span>
                </div>
              ))}
              <div className="order-line">
                <span>Total ({selected.length} seat{selected.length > 1 ? "s" : ""})</span>
                <span>PKR {(selected.length * price).toLocaleString()}</span>
              </div>
            </>
          )}
          <button className="btn-primary"
            style={{ width:"100%", justifyContent:"center", marginTop:24, opacity: selected.length ? 1 : 0.35 }}
            disabled={!selected.length} onClick={handleProceed}>
            Reserve & Pay →
          </button>
          {selected.length > 0 && (
            <button className="btn-ghost" style={{ width:"100%", justifyContent:"center", marginTop:10 }}
              onClick={() => setSelected([])}>Clear Selection</button>
          )}
        </div>
      </div>
    </div>
  );
}
