import { useState, useEffect } from "react"
import { LogoFull } from "./Logo"
import { apiMe, clearToken, checkHealth } from "./api"
import Landing from "./pages/LandingPage"
import Login   from "./pages/LoginPage"
import Upload  from "./pages/UploadPage"
import Result  from "./pages/ResultPage"
import History from "./pages/HistoryPage"
import About   from "./pages/AboutPage"

const LINKS = [
  { id:"upload",  label:"Analyze" },
  { id:"history", label:"History" },
  { id:"about",   label:"About"   },
]

export default function App() {
  const [page,        setPage]        = useState("landing")
  const [result,      setResult]      = useState(null)
  const [user,        setUser]        = useState(null)
  const [guestUsed,   setGuestUsed]   = useState(false)
  const [storageMode, setStorageMode] = useState("atlas") // "atlas" | "local"

  // On mount: restore session from token + health check
  useEffect(() => {
    // Health / wake up backend
    checkHealth()
      .then(d => setStorageMode(d.storage || "atlas"))
      .catch(() => {})

    // Restore session if token exists
    apiMe()
      .then(u => {
        setUser(u)
        setPage("upload")
      })
      .catch(() => {
        // Token missing or expired — stay on landing
      })
  }, [])

  const home = () => { setResult(null); setPage("upload") }

  const handleResult = r => {
    if (!user) setGuestUsed(true)
    setResult(r)
    setPage("result")
  }

  const handleLogout = () => {
    clearToken()
    setUser(null)
    setGuestUsed(false)
    setPage("landing")
  }

  if (page === "landing") return <Landing onStart={() => setPage("login")} />
  if (page === "login")   return <Login onLogin={u => { setUser(u); setPage("upload") }} onBack={() => setPage("landing")} />

  const isGuest  = !user || user.email === "guest"
  const isLocked = isGuest && guestUsed

  return (
    <div className="min-h-screen grid-bg" style={{ background: "var(--bg)" }}>

      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 glass" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 h-[60px] flex items-center justify-between">

          <button onClick={home} className="flex items-center">
            <LogoFull size={34}/>
          </button>

          <nav className="flex gap-1">
            {LINKS.map(n => {
              const active = page === n.id || (n.id === "upload" && page === "result")
              return (
                <button key={n.id}
                  onClick={() => n.id === "upload" ? home() : setPage(n.id)}
                  className="px-4 py-2 rounded-lg font-inter font-semibold text-[13px] tracking-wider uppercase transition-all"
                  style={{
                    color:      active ? "var(--accent)" : "var(--sub)",
                    background: active ? "rgba(56,189,248,0.07)" : "transparent",
                  }}>
                  {n.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-4">
            {/* Storage mode dot */}
            <div className="flex items-center gap-2">
              <span className="w-[7px] h-[7px] rounded-full pdot"
                style={{ background: storageMode === "atlas" ? "var(--real)" : "var(--warn)" }} />
              <span className="font-mono text-[9px] tracking-widest" style={{ color: "var(--dim)" }}>
                {storageMode === "atlas" ? "ATLAS" : "LOCAL"}
              </span>
            </div>

            {/* User info */}
            {user && user.email !== "guest" ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-lg">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                    style={{ background: "linear-gradient(135deg,var(--accent),var(--accent2))", color: "#fff" }}>
                    {user.name?.[0]?.toUpperCase() || "U"}
                  </div>
                  <span className="font-inter text-[12px]" style={{ color: "var(--sub)" }}>{user.name}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-s px-3 py-1.5 rounded-lg text-[10px]">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="pill pill-amber">Guest</span>
                <button onClick={() => setPage("login")} className="btn btn-p px-3 py-1.5 rounded-lg text-[10px]">
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="pt-[60px]">
        {page === "upload"  && <Upload  onResult={handleResult} isLocked={isLocked} onSignIn={() => setPage("login")} />}
        {page === "result"  && <Result  result={result} onBack={home} />}
        {page === "history" && <History isGuest={isGuest} onSignIn={() => setPage("login")} storageMode={storageMode} />}
        {page === "about"   && <About />}
      </main>

      <footer className="mt-20 py-7" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-widest" style={{ color: "var(--dim)" }}>DEEPINTEGRITY © 2025–2026</p>
          <div className="flex flex-wrap gap-2">
            {["EfficientNetB5","MTCNN","FaceForensics++","FastAPI","MongoDB","React"].map(t => (
              <span key={t} className="pill pill-dim">{t}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
