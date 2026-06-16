import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { routeAPI } from "../api";

export default function RoutesPage() {
  const navigate = useNavigate();
  const [routes,  setRoutes]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");
  const [search,  setSearch]  = useState({ from:"", to:"" });

  const fetchRoutes = async (params = {}) => {
    setLoading(true); setError("");
    try {
      const res = await routeAPI.getAll(params);
      setRoutes(res.data.routes);
    } catch { setError("Could not load routes. Please refresh."); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRoutes(); }, []);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">Our Network</span>
        <h1>All Routes</h1>
        <p>Direct connections to major cities. Select a route to book your seats.</p>
      </div>

      {/* Search */}
      <div className="glass-card" style={{ cursor:"default", marginBottom:32, padding:"20px 24px" }}>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" }}>
          <input className="form-input" placeholder="From (e.g. Sahiwal)" style={{ flex:1, minWidth:140, marginBottom:0 }}
            value={search.from} onChange={e => setSearch({ ...search, from: e.target.value })} />
          <span style={{ color:"var(--gold)", fontSize:18 }}>→</span>
          <input className="form-input" placeholder="To (e.g. Lahore)" style={{ flex:1, minWidth:140, marginBottom:0 }}
            value={search.to} onChange={e => setSearch({ ...search, to: e.target.value })} />
          <button className="btn-primary" onClick={() => fetchRoutes(search)}>Search</button>
          {(search.from || search.to) && (
            <button className="btn-ghost" onClick={() => { setSearch({ from:"", to:"" }); fetchRoutes(); }}>Clear</button>
          )}
        </div>
      </div>

      {loading && (
        <div style={{ textAlign:"center", padding:"60px 0", color:"var(--gold)",
          fontFamily:"var(--font-display)", fontSize:22 }}>Loading routes…</div>
      )}
      {error && (
        <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)",
          color:"#ef4444", borderRadius:"var(--radius-sm)", padding:16, marginBottom:24 }}>{error}</div>
      )}
      {!loading && !error && routes.length === 0 && (
        <div style={{ textAlign:"center", padding:"60px 0", color:"var(--silver-3)" }}>
          No routes found. Try a different search.
        </div>
      )}

      <div className="route-list">
        {routes.map((r, i) => (
          <div className="route-item" key={r._id} style={{ animationDelay:`${i * 0.06}s` }}>
            <div>
              <div className="route-cities">
                <span className="city-name">{r.from}</span>
                <span className="route-arrow">→</span>
                <span className="city-name">{r.to}</span>
              </div>
              <div style={{ marginTop:8, display:"flex", gap:8, flexWrap:"wrap" }}>
                <span className="badge badge-gold" style={{ fontSize:10 }}>{r.coachClass}</span>
                {r.amenities?.wifi  && <span className="badge badge-royal" style={{ fontSize:10 }}>📶 WiFi</span>}
                {r.amenities?.meals && <span className="badge badge-royal" style={{ fontSize:10 }}>🍽 Meals</span>}
                {r.amenities?.usb   && <span className="badge badge-royal" style={{ fontSize:10 }}>🔌 USB</span>}
              </div>
            </div>
            <div className="route-meta">
              <span className="route-detail">⏱ {r.duration}</span>
              <span className="route-detail">{r.schedules?.length || 0} departures/day</span>
              <span className="route-price">PKR {r.price?.economy?.toLocaleString()}</span>
              <button className="btn-primary" style={{ padding:"10px 22px", fontSize:13 }}
                onClick={() => navigate("/seats", { state: { route: r } })}>
                Select Seats →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
