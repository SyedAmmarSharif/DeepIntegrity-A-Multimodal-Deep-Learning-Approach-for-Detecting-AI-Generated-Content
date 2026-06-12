import { useState, useRef } from "react"
import { analyzeVideo } from "../api"

const STEPS = [
  "Extracting video frames...",
  "Detecting facial regions with MTCNN...",
  "Running EfficientNetB5 classification...",
  "Generating timestamp segments...",
  "Compiling detection report...",
]

const TYPES = ["Deepfakes","Face2Face","FaceSwap","NeuralTextures","DeepFakeDetection","FaceShifter"]

export default function UploadPage({ onResult, isLocked, onSignIn }) {
  const [file,   setFile]   = useState(null)
  const [busy,   setBusy]   = useState(false)
  const [err,    setErr]    = useState(null)
  const [drag,   setDrag]   = useState(false)
  const [step,   setStep]   = useState(0)
  const ref = useRef()

  const pick = f => {
    setErr(null)
    if (!f) return
    if (!["video/mp4","video/quicktime","video/x-msvideo","video/webm"].includes(f.type)) {
      setErr("Invalid format. Upload MP4, MOV, AVI, or WEBM."); return
    }
    if (f.size > 200*1024*1024) { setErr("File too large. Maximum is 200MB."); return }
    setFile(f)
  }

  const run = async () => {
    if (!file || busy || isLocked) return
    setBusy(true); setErr(null); setStep(0)
    let s = 0
    const iv = setInterval(() => { s = (s+1) % STEPS.length; setStep(s) }, 1800)
    try {
      const r = await analyzeVideo(file)
      clearInterval(iv)
      onResult(r)
    } catch(e) {
      clearInterval(iv)
      setErr(e.message)
      setBusy(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {/* Header */}
      <div className="mb-10 afu">
        <span className="pill pill-blue mb-3 inline-block">Detection Engine</span>
        <h1 className="font-orbitron font-bold" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)", color: "var(--text)" }}>
          Analyze Video Content
        </h1>
        <p className="font-inter text-base mt-2 max-w-lg" style={{ color: "var(--sub)", lineHeight: 1.7 }}>
          Upload a social media reel. Maximum 60 seconds · MP4, MOV, AVI, or WEBM · Max 200MB
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

        {/* LEFT — Upload Zone */}
        <div className="lg:col-span-3 space-y-4 afu d1">

          {/* GUEST LOCKED STATE */}
          {isLocked ? (
            <div className="relative rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(251,191,36,0.25)" }}>
              {/* Blurred upload zone behind */}
              <div className="filter blur-sm pointer-events-none select-none"
                style={{ padding: "3.5rem 2rem", background: "rgba(255,255,255,0.015)" }}>
                <div className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ background: "var(--bg3)" }}>📤</div>
                  <div className="text-center space-y-1.5">
                    <p className="font-inter font-semibold text-lg" style={{ color: "var(--text)" }}>Drop your video here</p>
                    <p className="font-inter text-sm" style={{ color: "var(--sub)" }}>or click to browse</p>
                  </div>
                </div>
              </div>

              {/* Lock overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8"
                style={{ background: "rgba(6,6,26,0.85)", backdropFilter: "blur(4px)" }}>
                <div className="text-5xl">🔒</div>
                <div className="text-center space-y-2">
                  <p className="font-orbitron font-bold text-base" style={{ color: "var(--text)" }}>
                    Guest Limit Reached
                  </p>
                  <p className="font-inter text-sm leading-relaxed max-w-xs" style={{ color: "var(--sub)" }}>
                    Guest users can analyze <span style={{ color: "var(--warn)" }}>1 video</span> per session.
                    Sign in to unlock unlimited analyses, history, and PDF reports.
                  </p>
                </div>
                <button onClick={onSignIn} className="btn btn-p px-8 py-3 rounded-xl">
                  Sign In to Continue →
                </button>
                <p className="font-mono text-[10px]" style={{ color: "var(--dim)", letterSpacing: ".08em" }}>
                  Free account · No credit card required
                </p>
              </div>
            </div>
          ) : (
            /* NORMAL UPLOAD ZONE */
            <div
              onDragOver={e => { e.preventDefault(); setDrag(true) }}
              onDragLeave={() => setDrag(false)}
              onDrop={e => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]) }}
              onClick={() => !busy && !file && ref.current.click()}
              className={`relative rounded-2xl transition-all duration-300${busy ? " scanning" : ""}${!file && !busy ? " cursor-pointer" : ""}`}
              style={{
                padding: "3.5rem 2rem",
                border: drag ? "1.5px solid var(--accent)" : file ? "1px solid var(--border2)" : "1.5px dashed rgba(255,255,255,0.09)",
                background: drag ? "rgba(56,189,248,0.03)" : "rgba(255,255,255,0.015)",
              }}
            >
              <input ref={ref} type="file"
                accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
                className="hidden" onChange={e => pick(e.target.files[0])} />

              {/* Corner brackets */}
              {[["top-2.5 left-2.5","border-t border-l"],["top-2.5 right-2.5","border-t border-r"],
                ["bottom-2.5 left-2.5","border-b border-l"],["bottom-2.5 right-2.5","border-b border-r"]].map(([p,b],i) => (
                <div key={i} className={`absolute w-4 h-4 ${p} ${b} rounded-sm`}
                  style={{ borderColor: "var(--accent)", opacity: drag ? 0.8 : 0.28 }} />
              ))}

              {busy ? (
                <div className="flex flex-col items-center gap-5 py-2">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-2 border-transparent spin"
                      style={{ borderTopColor: "var(--accent)", borderRightColor: "var(--accent2)" }} />
                    <div className="absolute inset-3 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.07)" }} />
                    <div className="absolute inset-0 flex items-center justify-center text-xl">🎯</div>
                  </div>
                  <div className="text-center space-y-2">
                    <p className="font-orbitron font-bold text-sm" style={{ color: "var(--accent)" }}>Analyzing Content</p>
                    <p className="font-mono text-[11px]" style={{ color: "var(--sub)" }}>{STEPS[step]}</p>
                  </div>
                  <div className="w-full max-w-xs space-y-1.5">
                    <div className="flex justify-between font-mono" style={{ color: "var(--dim)", fontSize: "9px" }}>
                      <span>Progress</span><span>{Math.round(((step+1)/STEPS.length)*100)}%</span>
                    </div>
                    <div className="h-[3px] rounded-full overflow-hidden" style={{ background: "var(--bg4)" }}>
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${((step+1)/STEPS.length)*100}%`, background: "linear-gradient(90deg,var(--accent),var(--accent2))" }} />
                    </div>
                  </div>
                </div>
              ) : file ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ background: "var(--bg3)" }}>🎬</div>
                  <div className="text-center">
                    <p className="font-inter font-semibold text-base" style={{ color: "var(--text)" }}>
                      {file.name.length > 42 ? file.name.slice(0,42)+"…" : file.name}
                    </p>
                    <p className="font-mono text-[11px] mt-1" style={{ color: "var(--sub)" }}>
                      {(file.size/(1024*1024)).toFixed(1)} MB · Ready for analysis
                    </p>
                  </div>
                  <button onClick={e => { e.stopPropagation(); setFile(null) }}
                    className="font-inter text-sm px-4 py-1.5 rounded-lg transition-colors"
                    style={{ color: "var(--sub)", border: "1px solid var(--border)" }}>
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl float"
                    style={{ background: "var(--bg3)" }}>📤</div>
                  <div className="text-center space-y-1.5">
                    <p className="font-inter font-semibold text-lg" style={{ color: "var(--text)" }}>Drop your video here</p>
                    <p className="font-inter text-sm" style={{ color: "var(--sub)" }}>
                      or <span style={{ color: "var(--accent)" }}>click to browse</span>
                    </p>
                    <p className="font-mono" style={{ color: "var(--dim)", fontSize: "10px", letterSpacing: ".08em" }}>
                      MP4 · MOV · AVI · WEBM · MAX 60s · MAX 200MB
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Error */}
          {err && (
            <div className="rounded-xl px-4 py-3 flex gap-3 afi"
              style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.18)" }}>
              <span className="shrink-0">⚠️</span>
              <p className="font-inter text-sm" style={{ color: "#f87171" }}>{err}</p>
            </div>
          )}

          {/* Analyze button */}
          <button
            onClick={isLocked ? onSignIn : run}
            disabled={(!file || busy) && !isLocked}
            className="btn btn-p w-full py-4 rounded-xl"
          >
            {isLocked
              ? "Sign In to Analyze More →"
              : busy
              ? "Analyzing..."
              : "Run Deepfake Detection →"
            }
          </button>

          <p className="text-center font-mono text-[10px] tracking-wider" style={{ color: "var(--dim)" }}>
            Supports Instagram · Facebook · X (Twitter)
          </p>
        </div>

        {/* RIGHT — Info Panel */}
        <div className="lg:col-span-2 space-y-4 afu d2">

          <div className="glass rounded-2xl p-5 space-y-4">
            <p className="font-orbitron font-bold text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              Detection Pipeline
            </p>
            {[
              { l:"Face Detection",    v:"MTCNN",           c:"var(--accent)"  },
              { l:"Classification",    v:"EfficientNetB5",  c:"var(--accent)"  },
              { l:"Training Data",     v:"FF++ + DFDC",     c:"var(--accent)"  },
              { l:"Precision",         v:"Timestamp-level", c:"var(--accent3)" },
              { l:"Video Limit",       v:"60 seconds",      c:"var(--sub)"     },
              { l:"Backend",           v:"FastAPI",          c:"var(--sub)"     },
              { l:"Database",          v:"MongoDB Atlas",   c:"var(--sub)"     },
            ].map(x => (
              <div key={x.l} className="flex justify-between items-center">
                <span className="font-inter text-sm" style={{ color: "var(--sub)" }}>{x.l}</span>
                <span className="font-orbitron font-bold text-[10px]" style={{ color: x.c }}>{x.v}</span>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-5 space-y-3">
            <p className="font-orbitron font-bold text-[10px] uppercase tracking-widest" style={{ color: "var(--accent3)" }}>
              Detectable Manipulations
            </p>
            {TYPES.map(m => (
              <div key={m} className="flex items-center gap-2">
                <span className="w-[5px] h-[5px] rounded-full shrink-0" style={{ background: "var(--accent3)" }} />
                <span className="font-inter text-sm" style={{ color: "var(--sub)" }}>{m}</span>
              </div>
            ))}
          </div>

          {/* Guest notice */}
          {!isLocked && (
            <div className="glass rounded-2xl p-5 space-y-2"
              style={{ border: "1px solid rgba(251,191,36,0.15)" }}>
              <p className="font-orbitron font-bold text-[10px] uppercase tracking-widest" style={{ color: "var(--warn)" }}>
                Guest Access
              </p>
              <p className="font-inter text-sm" style={{ color: "var(--sub)" }}>
                You have <span style={{ color: "var(--warn)", fontWeight: 600 }}>1 free analysis</span> as a guest.
                Sign in for unlimited analyses, full history, and PDF reports.
              </p>
              <button onClick={onSignIn}
                className="font-inter text-sm font-semibold transition-colors hover:text-white mt-1"
                style={{ color: "var(--accent)" }}>
                Create free account →
              </button>
            </div>
          )}

          <div className="glass rounded-2xl p-5 space-y-3">
            <p className="font-orbitron font-bold text-[10px] uppercase tracking-widest" style={{ color: "var(--warn)" }}>
              Limitations
            </p>
            {["Instagram, Facebook, X only","Max 60 seconds per video","Human face videos only","No CGI or animated content"].map(l => (
              <div key={l} className="flex items-center gap-2">
                <span className="w-[5px] h-[5px] rounded-full shrink-0" style={{ background: "var(--warn)" }} />
                <span className="font-inter text-sm" style={{ color: "var(--sub)" }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
