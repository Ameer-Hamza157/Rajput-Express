import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();
  const [form, setForm]     = useState({ email: "", password: "" });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setError("");
    if (!form.email || !form.password) return setError("Please fill in all fields");
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      navigate(data.user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-box">
        <span className="box-eyebrow">✦ Welcome Back</span>
        <h2>Sign In</h2>
        <span className="box-sub">Continue your journey with Rajput Express</span>

        {error && (
          <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)",
            color:"#ef4444", borderRadius:"var(--radius-sm)", padding:"12px 16px", fontSize:14, marginBottom:20 }}>
            {error}
          </div>
        )}

        <div className="form-group">
          <label>Email Address</label>
          <input className="form-input" type="email" placeholder="you@example.com"
            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
            onKeyDown={e => e.key === "Enter" && handle()} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input className="form-input" type="password" placeholder="••••••••"
            value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
            onKeyDown={e => e.key === "Enter" && handle()} />
        </div>

        <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:28, marginTop:-8 }}>
          <a href="#" style={{ fontSize:13, color:"var(--gold)", opacity:0.8 }}>Forgot password?</a>
        </div>

        <button className="btn-primary" style={{ width:"100%", justifyContent:"center", opacity: loading ? 0.7 : 1 }}
          onClick={handle} disabled={loading}>
          {loading ? "Signing in…" : "Sign In →"}
        </button>

        <div className="gold-divider" style={{ margin:"28px 0" }} />
        <p style={{ textAlign:"center", fontSize:14, color:"var(--silver-3)" }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color:"var(--gold)", fontWeight:600 }}>Create Account</Link>
        </p>
      </div>
    </div>
  );
}
