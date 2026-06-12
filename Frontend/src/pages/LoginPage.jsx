import { useState } from "react"
import { apiLogin, apiRegister, setToken } from "../api"

export default function LoginPage({ onLogin, onBack }) {
  const [tab,  setTab]  = useState("signin")
  const [name, setName] = useState("")
  const [email,setEmail]= useState("")
  const [pass, setPass] = useState("")
  const [pass2,setPass2]= useState("")
  const [err,  setErr]  = useState(null)
  const [busy, setBusy] = useState(false)

  const switchTab = t => { setTab(t); setErr(null); setPass(""); setPass2("") }

  const validate = () => {
    if (tab === "signup" && !name.trim())
      return "Please enter your full name."
    if (!email.trim())
      return "Please enter your email address."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return "Please enter a valid email address."
    if (!pass)
      return "Please enter a password."
    if (pass.length < 6)
      return "Password must be at least 6 characters."
    if (tab === "signup" && pass !== pass2)
      return "Passwords do not match."
    return null
  }

  const submit = async e => {
    e.preventDefault()
    const validationErr = validate()
    if (validationErr) { setErr(validationErr); return }

    setBusy(true); setErr(null)
    try {
      const res = tab === "signup"
        ? await apiRegister(name.trim(), email.trim(), pass)
        : await apiLogin(email.trim(), pass)

      // Store JWT — persists across refreshes
      setToken(res.token)
      onLogin(res.user)
    } catch (e) {
      setErr(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center px-6 relative"
      style={{ background: "var(--bg)" }}>
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(56,189,248,0.055)" }}/>
      <div className="absolute bottom-1/3 right-1/4 w-60 h-60 rounded-full blur-[80px] pointer-events-none"
        style={{ background: "rgba(129,140,248,0.055)" }}/>

      <div className="relative w-full max-w-[420px] afu">
        <button onClick={onBack}
          className="flex items-center gap-2 mb-8 font-inter font-medium text-sm transition-colors hover:text-white"
          style={{ color: "var(--sub)" }}>
          ← Back
        </button>

        <div className="glass2 rounded-2xl p-8 space-y-6 glow-blue corners">

          {/* Logo */}
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-3">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-xl"
                  style={{ background: "linear-gradient(135deg,var(--accent),var(--accent2))" }}/>
                <div className="absolute inset-[1.5px] rounded-[9px] flex items-center justify-center"
                  style={{ background: "var(--bg2)" }}>
                  <span className="font-orbitron font-black text-sm grad-text">DI</span>
                </div>
              </div>
            </div>
            <h1 className="font-orbitron font-bold text-xl" style={{ color: "var(--text)" }}>DeepIntegrity</h1>
            <p className="font-inter text-sm" style={{ color: "var(--sub)" }}>AI-Generated Content Detection</p>
          </div>

          {/* Tabs */}
          <div className="flex rounded-xl overflow-hidden"
            style={{ background: "var(--bg3)", border: "1px solid var(--border)" }}>
            {["signin","signup"].map(t => (
              <button key={t} onClick={() => switchTab(t)}
                className="flex-1 py-2.5 font-orbitron font-bold text-[10px] uppercase tracking-widest transition-all"
                style={{
                  background: tab === t ? "linear-gradient(135deg,var(--accent),var(--accent2))" : "transparent",
                  color:      tab === t ? "#fff" : "var(--sub)",
                }}>
                {t === "signin" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">

            {/* Name — signup only */}
            {tab === "signup" && (
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] uppercase tracking-widest block"
                  style={{ color: "var(--dim)" }}>Full Name</label>
                <input value={name} onChange={e => setName(e.target.value)}
                  placeholder="Syed Ammar Sharif"
                  className="inp w-full px-4 py-3 rounded-xl"/>
              </div>
            )}

            {/* Email */}
            <div className="space-y-1.5">
              <label className="font-mono text-[10px] uppercase tracking-widest block"
                style={{ color: "var(--dim)" }}>Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="inp w-full px-4 py-3 rounded-xl"/>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="font-mono text-[10px] uppercase tracking-widest block"
                style={{ color: "var(--dim)" }}>Password</label>
              <input type="password" value={pass} onChange={e => setPass(e.target.value)}
                placeholder="Min. 6 characters"
                className="inp w-full px-4 py-3 rounded-xl"/>
            </div>

            {/* Confirm password — signup only */}
            {tab === "signup" && (
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] uppercase tracking-widest block"
                  style={{ color: "var(--dim)" }}>Confirm Password</label>
                <input type="password" value={pass2} onChange={e => setPass2(e.target.value)}
                  placeholder="Re-enter password"
                  className="inp w-full px-4 py-3 rounded-xl"/>
              </div>
            )}

            {/* Error */}
            {err && (
              <div className="rounded-xl px-4 py-3 afi"
                style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)" }}>
                <p className="font-inter text-sm" style={{ color: "var(--fake)" }}>⚠ {err}</p>
              </div>
            )}

            <button type="submit" disabled={busy} className="btn btn-p w-full py-4 rounded-xl mt-1">
              {busy ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full spin"/>
                  {tab === "signin" ? "Signing in..." : "Creating account..."}
                </span>
              ) : tab === "signin" ? "Sign In →" : "Create Account →"}
            </button>
          </form>

          <div className="div-h"/>

          {/* Guest */}
          <div className="space-y-3 text-center">
            <p className="font-inter text-sm" style={{ color: "var(--sub)" }}>Just exploring?</p>
            <button onClick={() => onLogin({ id: "guest", email: "guest", name: "Guest" })}
              className="btn btn-s w-full py-3 rounded-xl">
              Continue as Guest
            </button>
            <p className="font-inter text-[11px]" style={{ color: "var(--dim)" }}>
              Guest mode — 1 free analysis, no history saved
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
