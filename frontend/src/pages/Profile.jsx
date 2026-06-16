import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../api";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm]   = useState({ name: user?.name || "", phone: user?.phone || "", dob: user?.dob?.split("T")[0] || "" });
  const [pwForm, setPwForm] = useState({ currentPassword:"", newPassword:"", confirm:"" });
  const [msg,  setMsg]    = useState("");
  const [err,  setErr]    = useState("");
  const [pwMsg, setPwMsg] = useState("");
  const [pwErr, setPwErr] = useState("");
  const [saving,  setSaving]  = useState(false);
  const [savingPw, setSavingPw] = useState(false);

  const handleProfile = async () => {
    setSaving(true); setMsg(""); setErr("");
    try {
      const res = await authAPI.updateProfile(form);
      updateUser(res.data.user);
      setMsg("Profile updated successfully!");
    } catch (e) { setErr(e.response?.data?.message || "Update failed."); }
    finally { setSaving(false); }
  };

  const handlePassword = async () => {
    if (pwForm.newPassword !== pwForm.confirm) return setPwErr("Passwords do not match");
    if (pwForm.newPassword.length < 6) return setPwErr("New password min 6 chars");
    setSavingPw(true); setPwMsg(""); setPwErr("");
    try {
      await authAPI.changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      setPwMsg("Password changed successfully!");
      setPwForm({ currentPassword:"", newPassword:"", confirm:"" });
    } catch (e) { setPwErr(e.response?.data?.message || "Password change failed."); }
    finally { setSavingPw(false); }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">Account Settings</span>
        <h1>My Profile</h1>
        <p>Update your personal information and password.</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:28 }}>
        {/* Profile form */}
        <div className="glass-card" style={{ cursor:"default" }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontSize:22, marginBottom:24 }}>Personal Info</h3>

          {msg && <div style={{ background:"var(--green-dim)", border:"1px solid rgba(34,197,94,0.25)", color:"var(--green)", borderRadius:"var(--radius-sm)", padding:"12px 16px", fontSize:14, marginBottom:20 }}>{msg}</div>}
          {err && <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", color:"#ef4444", borderRadius:"var(--radius-sm)", padding:"12px 16px", fontSize:14, marginBottom:20 }}>{err}</div>}

          <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:28, padding:"20px", background:"var(--gold-dim)", borderRadius:"var(--radius)", border:"1px solid var(--border-gold)" }}>
            <div style={{ width:56, height:56, borderRadius:"50%", background:"var(--gold)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, color:"var(--black)", fontWeight:700 }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:20, fontWeight:700 }}>{user?.name}</div>
              <div style={{ fontSize:13, color:"var(--silver-3)" }}>{user?.email}</div>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"var(--gold)", marginTop:4 }}>{user?.role}</div>
            </div>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input className="form-input" placeholder="+92-300-0000000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Date of Birth</label>
            <input className="form-input" type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} />
          </div>

          <button className="btn-primary" style={{ opacity: saving ? 0.7 : 1 }} onClick={handleProfile} disabled={saving}>
            {saving ? "Saving…" : "Save Changes →"}
          </button>
        </div>

        {/* Change password */}
        <div className="glass-card" style={{ cursor:"default" }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontSize:22, marginBottom:24 }}>Change Password</h3>

          {pwMsg && <div style={{ background:"var(--green-dim)", border:"1px solid rgba(34,197,94,0.25)", color:"var(--green)", borderRadius:"var(--radius-sm)", padding:"12px 16px", fontSize:14, marginBottom:20 }}>{pwMsg}</div>}
          {pwErr && <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", color:"#ef4444", borderRadius:"var(--radius-sm)", padding:"12px 16px", fontSize:14, marginBottom:20 }}>{pwErr}</div>}

          <div className="form-group">
            <label>Current Password</label>
            <input className="form-input" type="password" placeholder="••••••••"
              value={pwForm.currentPassword} onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })} />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input className="form-input" type="password" placeholder="Min. 6 characters"
              value={pwForm.newPassword} onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input className="form-input" type="password" placeholder="Repeat new password"
              value={pwForm.confirm} onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })} />
          </div>

          <button className="btn-outline" style={{ opacity: savingPw ? 0.7 : 1 }} onClick={handlePassword} disabled={savingPw}>
            {savingPw ? "Changing…" : "Change Password →"}
          </button>
        </div>
      </div>
    </div>
  );
}
