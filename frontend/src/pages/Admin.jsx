import { useState, useEffect } from "react";
import { adminAPI, bookingAPI } from "../api";

export default function Admin() {
  const [stats,    setStats]    = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [tab,      setTab]      = useState("overview");

  useEffect(() => {
    adminAPI.getStats()
      .then(res => { setStats(res.data.stats); setBookings(res.data.recentBookings); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statusStyle = {
    confirmed: { background:"var(--green-dim)", color:"var(--green)",  border:"1px solid rgba(34,197,94,0.25)" },
    pending:   { background:"var(--gold-dim)",  color:"var(--gold)",   border:"1px solid var(--border-gold)"   },
    cancelled: { background:"rgba(239,68,68,0.08)", color:"#ef4444",   border:"1px solid rgba(239,68,68,0.22)" },
    completed: { background:"var(--royal-dim)", color:"#7aa0ff",       border:"1px solid var(--border-royal)"  },
  };

  const statCards = stats ? [
    { num: stats.totalBookings,   label:"Total Bookings",  icon:"🎫" },
    { num: stats.totalUsers,      label:"Registered Users",icon:"👥" },
    { num: `PKR ${(stats.totalRevenue/1000).toFixed(0)}K`, label:"Total Revenue", icon:"💰" },
    { num: stats.totalRoutes,     label:"Active Routes",   icon:"🚍" },
  ] : [];

  const tabs = ["overview","bookings"];

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">Operations Panel</span>
        <h1>Admin Dashboard</h1>
        <p>Live overview of bookings, passengers, and revenue.</p>
      </div>

      {/* Tab nav */}
      <div style={{ display:"flex", gap:8, marginBottom:36, borderBottom:"1px solid var(--border-silver)", paddingBottom:16 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding:"8px 22px", borderRadius:"var(--radius-sm)", fontSize:13, fontWeight:600,
              cursor:"pointer", border:"none", fontFamily:"var(--font-body)", textTransform:"capitalize",
              background: tab === t ? "var(--gold)" : "transparent",
              color: tab === t ? "var(--black)" : "var(--silver-3)",
              transition:"all .2s" }}>
            {t}
          </button>
        ))}
      </div>

      {loading && (
        <div style={{ textAlign:"center", padding:"60px 0", color:"var(--gold)", fontFamily:"var(--font-display)", fontSize:22 }}>
          Loading dashboard…
        </div>
      )}

      {!loading && tab === "overview" && (
        <>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20, marginBottom:48 }}>
            {statCards.map((s, i) => (
              <div className="admin-stat-card" key={i}>
                <span className="icon">{s.icon}</span>
                <span className="num">{s.num}</span>
                <span className="label">{s.label}</span>
              </div>
            ))}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
            <div className="glass-card" style={{ cursor:"default" }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontSize:20, marginBottom:20 }}>Quick Stats</h3>
              {[
                ["Confirmed Bookings", stats?.confirmedBookings],
                ["Cancelled Bookings", stats?.cancelledBookings],
                ["Completion Rate",    stats?.totalBookings ? `${Math.round((stats.confirmedBookings/stats.totalBookings)*100)}%` : "0%"],
              ].map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"12px 0",
                  borderBottom:"1px solid var(--border-silver)", fontSize:14 }}>
                  <span style={{ color:"var(--silver-3)" }}>{k}</span>
                  <span style={{ fontWeight:600, color:"var(--gold)" }}>{v}</span>
                </div>
              ))}
            </div>
            <div className="glass-card" style={{ cursor:"default" }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontSize:20, marginBottom:20 }}>Revenue Summary</h3>
              <div style={{ fontFamily:"var(--font-display)", fontSize:48, fontWeight:700, color:"var(--gold)", lineHeight:1, marginBottom:8 }}>
                PKR {stats?.totalRevenue?.toLocaleString()}
              </div>
              <p style={{ fontSize:13 }}>Total confirmed revenue from all bookings</p>
            </div>
          </div>
        </>
      )}

      {!loading && tab === "bookings" && (
        <div className="glass-card" style={{ cursor:"default", padding:0, overflow:"hidden" }}>
          <div style={{ padding:"24px 28px", borderBottom:"1px solid var(--border-silver)" }}>
            <h3 style={{ fontFamily:"var(--font-display)", fontSize:22 }}>Recent Bookings</h3>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:14 }}>
              <thead>
                <tr style={{ borderBottom:"1px solid var(--border-silver)" }}>
                  {["Booking ID","Route","Passenger","Date","Seats","Amount","Status"].map(h => (
                    <th key={h} style={{ padding:"14px 20px", textAlign:"left", fontWeight:600,
                      fontSize:11, letterSpacing:1, textTransform:"uppercase", color:"var(--silver-4)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b._id} style={{ borderBottom:"1px solid var(--border-silver)", transition:"background .2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--gold-dim)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding:"14px 20px", color:"var(--gold)", fontWeight:600, fontFamily:"var(--font-display)", fontSize:14 }}>{b.bookingId}</td>
                    <td style={{ padding:"14px 20px", color:"var(--silver)" }}>{b.route?.from} → {b.route?.to}</td>
                    <td style={{ padding:"14px 20px", color:"var(--silver-3)" }}>{b.user?.name}</td>
                    <td style={{ padding:"14px 20px", color:"var(--silver-3)" }}>{new Date(b.journeyDate).toLocaleDateString()}</td>
                    <td style={{ padding:"14px 20px", color:"var(--silver-3)" }}>{b.seats?.join(", ")}</td>
                    <td style={{ padding:"14px 20px", color:"var(--silver)", fontWeight:600 }}>PKR {b.fare?.totalAmount?.toLocaleString()}</td>
                    <td style={{ padding:"14px 20px" }}>
                      <span style={{ fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20, letterSpacing:0.5, ...statusStyle[b.status] }}>
                        {b.status?.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
