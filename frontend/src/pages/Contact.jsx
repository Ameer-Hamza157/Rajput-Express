import { useState } from "react";
import { contactAPI } from "../api";

export default function Contact() {
  const [form, setForm]   = useState({ name:"", email:"", subject:"", message:"" });
  const [sent, setSent]   = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const upd = k => e => setForm({ ...form, [k]: e.target.value });
  const subjects = ["Booking Enquiry","Ticket Cancellation","Lost & Found","Complaint / Feedback","Corporate Travel","Other"];

  const validate = () => {
    const e = {};
    if (!form.name.trim())               e.name    = "Name is required";
    if (!form.email.includes("@"))       e.email   = "Valid email required";
    if (!form.subject)                   e.subject = "Please select a subject";
    if (form.message.trim().length < 10) e.message = "Message too short";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    try {
      await contactAPI.send(form);
      setSent(true);
    } catch { setErrors({ message: "Failed to send. Please try again." }); }
    finally { setLoading(false); }
  };

  const errStyle = { fontSize:12, color:"var(--red)", marginTop:6, display:"block" };

  if (sent) return (
    <div className="auth-wrapper">
      <div className="glass-box" style={{ textAlign:"center" }}>
        <div style={{ fontSize:60, marginBottom:20 }}>✅</div>
        <h2 style={{ marginBottom:12 }}>Message Sent!</h2>
        <p style={{ marginBottom:8 }}>We'll reply within 24 hours at</p>
        <p style={{ color:"var(--gold)", fontWeight:700, marginBottom:32 }}>{form.email}</p>
        <button className="btn-outline" style={{ width:"100%", justifyContent:"center" }}
          onClick={() => { setSent(false); setForm({ name:"",email:"",subject:"",message:"" }); }}>
          Send Another Message
        </button>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">Passenger Support</span>
        <h1>Contact Us</h1>
        <p>Our concierge team is available 24/7 to assist you.</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:36, alignItems:"start" }}>
        <div className="glass-card" style={{ cursor:"default" }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontSize:22, marginBottom:28 }}>Send a Message</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            <div className="form-group">
              <label>Full Name</label>
              <input className={`form-input${errors.name?" input-error":""}`} placeholder="Ali Rajput" value={form.name} onChange={upd("name")} />
              {errors.name && <span style={errStyle}>{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input className={`form-input${errors.email?" input-error":""}`} type="email" placeholder="you@example.com" value={form.email} onChange={upd("email")} />
              {errors.email && <span style={errStyle}>{errors.email}</span>}
            </div>
          </div>
          <div className="form-group">
            <label>Subject</label>
            <select className={`form-input${errors.subject?" input-error":""}`} value={form.subject} onChange={upd("subject")}>
              <option value="">Select a subject</option>
              {subjects.map(s => <option key={s}>{s}</option>)}
            </select>
            {errors.subject && <span style={errStyle}>{errors.subject}</span>}
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea className={`form-input${errors.message?" input-error":""}`}
              placeholder="Describe your query in detail…"
              rows={5} value={form.message} onChange={upd("message")}
              style={{ resize:"vertical" }} />
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:6 }}>
              {errors.message ? <span style={errStyle}>{errors.message}</span> : <span />}
              <span style={{ fontSize:12, color:"var(--silver-4)" }}>{form.message.length} / 500</span>
            </div>
          </div>
          <button className="btn-primary" style={{ opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
            {loading ? "Sending…" : "Send Message →"}
          </button>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {[
            { icon:"📞", label:"Phone Support", value:"+92-325-0656770",       sub:"Available 24 / 7"     },
            { icon:"✉️",  label:"Email Us",      value:"info@rajputexpress.com",sub:"Reply within 24 hours"},
            { icon:"📍", label:"Head Office",   value:"Railway Road, Sahiwal", sub:"Punjab, Pakistan"     },
            { icon:"🕐", label:"Office Hours",  value:"Mon–Sat  8am–10pm",     sub:"Sunday  9am–6pm"      },
          ].map((c,i) => (
            <div key={i} className="info-card">
              <span className="info-card-icon">{c.icon}</span>
              <div>
                <span className="info-card-label">{c.label}</span>
                <span className="info-card-value">{c.value}</span>
                <span className="info-card-sub">{c.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop:72 }}>
        <div style={{ marginBottom:28 }}>
          <span style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:"var(--gold)" }}>Quick Help</span>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:32, marginTop:10 }}>Frequently Asked Questions</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          {[
            { q:"How do I cancel my ticket?",         a:"Go to My Trips, select the booking and click Cancel. Refunds are processed in 3–5 business days." },
            { q:"Can I change my seat after booking?", a:"Seat changes are allowed up to 2 hours before departure via the app or by calling support."      },
            { q:"Is there a luggage limit?",           a:"1 bag (max 20kg) and 1 cabin bag. Extra luggage is PKR 200/kg."                                  },
            { q:"Do coaches have onboard WiFi?",       a:"All Gold Class and Royal Sleeper coaches include complimentary high-speed WiFi."                  },
          ].map((f,i) => (
            <div key={i} className="glass-card" style={{ cursor:"default" }}>
              <p style={{ fontSize:14.5, fontWeight:700, color:"var(--gold)", marginBottom:10, lineHeight:1.4 }}>{f.q}</p>
              <p style={{ fontSize:14, lineHeight:1.7 }}>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
