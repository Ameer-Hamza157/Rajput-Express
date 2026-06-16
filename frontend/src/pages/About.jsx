export default function About() {
  const features = [
    { icon:"🛋️", title:"Luxury Interiors",   desc:"Fully reclining leather seats with individual headrests, premium cushioning, and extra legroom on every route." },
    { icon:"❄️",  title:"Climate Control",    desc:"Individual AC vents and temperature controls at every seat ensure your personal comfort throughout the journey." },
    { icon:"📶",  title:"High-Speed WiFi",    desc:"Complimentary WiFi on all Gold and Royal Class coaches. Stay connected to work or entertainment the whole way." },
    { icon:"⏰",  title:"On-Time Guarantee",  desc:"99% departure punctuality since 2015. If we're late by over 30 minutes, you receive a 20% discount on your next booking." },
    { icon:"🎫",  title:"Instant E-Tickets",  desc:"Book in under 2 minutes. Your digital ticket arrives immediately and works directly from your phone — no printing needed." },
    { icon:"📞",  title:"24/7 Concierge",     desc:"Our dedicated passenger support team is available around the clock via phone, WhatsApp, or email for any assistance." },
  ];

  return (
    <div>
      {/* ── Hero ── */}
      <div style={{ textAlign:"center", padding:"110px 24px 72px", position:"relative" }}>
        <span style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase",
          color:"var(--gold)", marginBottom:18, display:"block" }}>
          ✦ Our Story
        </span>
        <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2.8rem,7vw,5.5rem)",
          fontWeight:700, color:"var(--silver)", letterSpacing:"-0.02em",
          background:"linear-gradient(135deg,var(--silver) 0%,rgba(248,250,252,0.7) 100%)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
          About Rajput Express
        </h1>
        <p style={{ maxWidth:580, margin:"24px auto 0", fontSize:17,
          lineHeight:1.8, color:"var(--silver-3)" }}>
          Since 2010, Rajput Express has defined premium intercity travel in Pakistan.
          We believe that the journey itself should be as memorable as the destination —
          combining five-star hospitality with reliable, punctual service.
        </p>
      </div>

      <div className="page-wrapper" style={{ paddingTop:0 }}>
        {/* Stats */}
        <div className="stats-row">
          {[
            { num:"15+",  label:"Years of Service"  },
            { num:"50K+", label:"Happy Passengers"  },
            { num:"12",   label:"Cities Connected"  },
            { num:"35",   label:"Premium Coaches"   },
          ].map((s, i) => (
            <div className="stat-item" key={i}>
              <span className="num">{s.num}</span>
              <span className="label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Features */}
        <div style={{ textAlign:"center", marginBottom:0 }}>
          <span style={{ fontSize:11, fontWeight:700, letterSpacing:3,
            textTransform:"uppercase", color:"var(--gold)" }}>
            Why Choose Us
          </span>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(1.8rem,3.5vw,2.8rem)",
            marginTop:10, color:"var(--silver)" }}>
            The Rajput Difference
          </h2>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <span className="feature-icon">{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="glass-card" style={{ marginTop:72, textAlign:"center",
          padding:"56px 40px", cursor:"default" }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:36, marginBottom:14 }}>
            Travel with Confidence
          </h2>
          <p style={{ marginBottom:36, fontSize:16, maxWidth:460, margin:"0 auto 36px" }}>
            Our team is ready to assist you with bookings, group travel, and corporate accounts.
          </p>
          <div style={{ display:"flex", gap:32, justifyContent:"center",
            flexWrap:"wrap", fontSize:15, color:"var(--silver-3)" }}>
            <span>📞 +92-325-0656770</span>
            <span>✉️ info@rajputexpress.com</span>
            <span>📍 Railway Road, Sahiwal</span>
          </div>
        </div>
      </div>
    </div>
  );
}
