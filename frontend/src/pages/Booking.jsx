import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Booking() {
  const navigate = useNavigate();
  const [data, setData] = useState({ from:"", to:"", date:"", passengers:"1" });
  const upd = k => e => setData({ ...data, [k]: e.target.value });

  const cities = ["Sahiwal","Lahore","Karachi","Islamabad","Multan","Peshawar","Quetta","Faisalabad"];

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">Step 1 of 3</span>
        <h1>Find Your Journey</h1>
        <p>Search available routes and select your travel date.</p>
      </div>

      <div className="booking-steps">
        <div className="step active" /><div className="step" /><div className="step" />
      </div>

      <div style={{ maxWidth:580 }}>
        <div className="glass-card" style={{ cursor:"default" }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontSize:24, marginBottom:28 }}>
            Search Routes
          </h3>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            <div className="form-group">
              <label>From</label>
              <select className="form-input" value={data.from} onChange={upd("from")}>
                <option value="">Departure city</option>
                {cities.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>To</label>
              <select className="form-input" value={data.to} onChange={upd("to")}>
                <option value="">Destination city</option>
                {cities.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            <div className="form-group">
              <label>Travel Date</label>
              <input className="form-input" type="date" value={data.date} onChange={upd("date")} />
            </div>
            <div className="form-group">
              <label>Passengers</label>
              <select className="form-input" value={data.passengers} onChange={upd("passengers")}>
                {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Passenger{n>1?"s":""}</option>)}
              </select>
            </div>
          </div>

          <button className="btn-primary" style={{ width:"100%", justifyContent:"center", marginTop:8, padding:15 }}
            onClick={() => navigate("/seats")}>
            Search Available Coaches →
          </button>
        </div>

        {/* Quick routes */}
        <div style={{ marginTop:32 }}>
          <p style={{ fontSize:12, fontWeight:700, letterSpacing:2, textTransform:"uppercase",
            color:"var(--gold)", marginBottom:16 }}>Popular Routes</p>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            {["Sahiwal → Lahore","Sahiwal → Karachi","Lahore → Islamabad"].map(r => (
              <button key={r} className="btn-ghost" style={{ fontSize:13, padding:"8px 18px" }}
                onClick={() => navigate("/seats")}>
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}