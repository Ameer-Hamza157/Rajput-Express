import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const buses = [
    { name: "Gold Class A1",   route: "Sahiwal → Lahore",    duration: "2h 30m",  price: 1200, badge: "Most Popular",   seats: "12 left",  icon: "⭐" },
    { name: "Royal Express B2",route: "Sahiwal → Karachi",   duration: "11h 00m", price: 4500, badge: "Overnight",      seats: "8 left",   icon: "🌙" },
    { name: "Prestige C3",     route: "Sahiwal → Islamabad", duration: "5h 45m",  price: 3000, badge: "Business",       seats: "15 left",  icon: "💼" },
    { name: "Swift D4",        route: "Sahiwal → Multan",    duration: "1h 45m",  price: 900,  badge: "Economy",        seats: "20 left",  icon: "⚡" },
  ];

  const amenities = [
    { icon: "🛋️", label: "Reclining Seats"  },
    { icon: "❄️",  label: "Personal AC"      },
    { icon: "📶",  label: "Free WiFi"        },
    { icon: "🎬",  label: "Entertainment"    },
    { icon: "🍽️",  label: "Onboard Meals"   },
    { icon: "🔌",  label: "USB Charging"     },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-eyebrow">
          ✦ &nbsp; Pakistan's Premier Bus Service &nbsp; ✦
        </div>

        <h1 className="hero-title">
          Travel in <em>True</em>
          <span className="hero-title-line2">Luxury</span>
        </h1>

        <p className="hero-subtitle">
          First-class comfort across Pakistan. Luxury interiors,
          punctual departures, and care at every mile of your journey.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate("/routes")}>
            Explore All Routes →
          </button>
          <button className="btn-ghost" onClick={() => navigate("/about")}>
            Our Story
          </button>
        </div>

        {/* Trust Numbers */}
        <div className="hero-trust">
          {[
            { num: "50K+", label: "Passengers" },
            { num: "99%",  label: "On-Time"    },
            { num: "12",   label: "Routes"     },
            { num: "24/7", label: "Support"    },
          ].map((t, i) => (
            <div className="hero-trust-item" key={i}>
              <span className="t-num">{t.num}</span>
              <span className="t-label">{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── BUS CARDS ── */}
      <div className="page-wrapper" style={{ paddingTop: 0 }}>
        <div className="page-header">
          <span className="eyebrow">Available Journeys</span>
          <h1>Choose Your Route</h1>
          <p>All coaches equipped with AC, WiFi, reclining seats, and professional drivers.</p>
        </div>

        <div className="grid">
          {buses.map((b, i) => (
            <div className="glass-card" key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <span className="card-badge">{b.icon} {b.badge}</span>
                <span style={{ fontSize: 12, color: "var(--silver-4)", fontWeight: 500 }}>
                  💺 {b.seats}
                </span>
              </div>

              <h4>{b.name}</h4>
              <p className="route-text">{b.route}</p>

              <div className="card-meta">
                <span>⏱ {b.duration}</span>
                <span>📅 Daily departures</span>
              </div>

              <div className="card-price">
                PKR {b.price.toLocaleString()}
                <sub> / seat</sub>
              </div>

              <div className="card-footer">
                <div className="badge badge-gold">✓ Available</div>
                <button className="btn-primary" style={{ padding: "10px 22px", fontSize: 13 }}
                  onClick={() => navigate("/seats")}>
                  Book →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ── AMENITIES STRIP ── */}
        <div className="gold-divider" style={{ marginTop: 80 }} />
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "var(--gold)" }}>
            What's Included
          </span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, marginTop: 10 }}>
            Every Journey, Every Comfort
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 1,
          background: "var(--border-silver)",
          borderRadius: "var(--radius)",
          overflow: "hidden",
          border: "1px solid var(--border-silver)",
          marginBottom: 80,
        }}>
          {amenities.map((a, i) => (
            <div key={i} style={{
              padding: "28px 16px",
              background: "rgba(13,21,38,0.75)",
              textAlign: "center",
              transition: "background 0.3s",
              cursor: "default",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(212,175,55,0.08)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(13,21,38,0.75)"}
            >
              <div style={{ fontSize: 28, marginBottom: 10 }}>{a.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 0.5, color: "var(--silver-3)" }}>
                {a.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}