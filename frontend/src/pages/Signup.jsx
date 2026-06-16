import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { register } = useAuth();
  const navigate     = useNavigate();
  const [form, setForm]     = useState({ name:"", dob:"", phone:"", email:"", password:"", confirm:"" });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);
  const upd = k => e => setForm({ ...form, [k]: e.target.value });

  const handle = async () => {
    setError("");
    if (!form.name || !form.email || !form.password) return setError("Name, email & password required");
    if (form.password !== form.confirm) return setError("Passwords do not match");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");
    setLoading(true);
    try {
      await register({ name:form.name, email:form.email, password:form.password, dob:form.dob, phone:form.phone });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-box">
        <span className="box-eyebrow">✦ New Account</span>
        <h2>Join the Journey</h2>
        <span className="box-sub">Thousands of passengers trust Rajput Express</span>

        {error && (
          <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)",
            color:"#ef4444", borderRadius:"var(--radius-sm)", padding:"12px 16px", fontSize:14, marginBottom:20 }}>
            {error}
          </div>
        )}

        <div className="form-group">
          <label>Full Name</label>
          <input className="form-input" placeholder="Ali Rajput" value={form.name} onChange={upd("name")} />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <div className="form-group">
            <label>Date of Birth</label>
            <input className="form-input" type="date" value={form.dob} onChange={upd("dob")} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input className="form-input" placeholder="+92-300-0000000" value={form.phone} onChange={upd("phone")} />
          </div>
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={upd("email")} />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <div className="form-group">
            <label>Password</label>
            <input className="form-input" type="password" placeholder="Min. 6 chars" value={form.password} onChange={upd("password")} />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input className="form-input" type="password" placeholder="Repeat" value={form.confirm} onChange={upd("confirm")} />
          </div>
        </div>

        <button className="btn-primary" style={{ width:"100%", justifyContent:"center", opacity: loading ? 0.7 : 1 }}
          onClick={handle} disabled={loading}>
          {loading ? "Creating account…" : "Create Account →"}
        </button>

        <p style={{ textAlign:"center", marginTop:24, fontSize:14, color:"var(--silver-3)" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color:"var(--gold)", fontWeight:600 }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
}
