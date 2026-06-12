const STEPS = [
  { n: "01", icon: "📤", t: "Upload", d: "Drop a social media reel or paste a link from Instagram, Facebook, or X" },
  { n: "02", icon: "🔬", t: "Extract", d: "MTCNN detects and crops every facial region across all sampled frames" },
  { n: "03", icon: "🧠", t: "Classify", d: "EfficientNetB5 scores each frame individually for manipulation artifacts" },
  { n: "04", icon: "📋", t: "Report", d: "FAKE / REAL verdict, confidence score, and exact manipulated timestamps" },
]

const LIMITS = [
  { icon: "🌐", t: "Platform Specific", d: "Instagram, Facebook, and X (Twitter) only" },
  { icon: "⏱", t: "60-Second Limit", d: "Videos must not exceed 60 seconds in length" },
  { icon: "👤", t: "Human Face Required", d: "CGI, animated, and non-face videos are not supported" },
  { icon: "📶", t: "Public Content Only", d: "URLs must be publicly accessible to be analyzed" },
]

const STATS = [
  { v: "EfficientNetB5", l: "Core Architecture" },
  { v: "MTCNN", l: "Face Detection" },
  { v: "FF++  &  DFDC  & CelebFake (v2)", l: "Training Datasets" },
  { v: "6 Types", l: "Manipulation Classes" },
  { v: "Timestamp", l: "Level Precision" },
]

export default function LandingPage({ onStart }) {
  return (
    <div className="min-h-screen grid-bg" style={{ background: "var(--bg)" }}>

      {/* status bar */}
      <div className="fixed top-0 inset-x-0 z-50 glass" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto px-6 h-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-[6px] h-[6px] rounded-full pdot" style={{ background: "var(--real)" }} />
            <span className="font-mono text-[9px] tracking-widest" style={{ color: "var(--dim)" }}>SYSTEM ACTIVE</span>
          </div>
          <span className="font-mono text-[9px] tracking-widest" style={{ color: "var(--dim)" }}>FINAL YEAR DESIGN PROJECT · 2025–2026</span>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-10 relative overflow-hidden">
        <div className="absolute top-1/3 left-[15%] w-[600px] h-[600px] rounded-full blur-[130px] pointer-events-none" style={{ background: "rgba(56,189,248,0.05)" }} />
        <div className="absolute bottom-1/4 right-[10%] w-[450px] h-[450px] rounded-full blur-[110px] pointer-events-none" style={{ background: "rgba(129,140,248,0.05)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[160px] pointer-events-none" style={{ background: "rgba(99,102,241,0.03)" }} />

        <div className="relative text-center max-w-5xl mx-auto space-y-8">

          <div className="afu">
            <span className="pill pill-blue">
              <span className="w-[5px] h-[5px] rounded-full pdot" style={{ background: "var(--accent)" }} />
              Deepfake &amp; AI Content Detection
            </span>
          </div>

          <div className="afu d1 space-y-2">
            <h1 className="font-orbitron font-black leading-none" style={{ fontSize: "clamp(3.8rem,11vw,9rem)", letterSpacing: "-0.02em" }}>
              <span style={{ color: "var(--text)" }}>Deep</span><span className="grad-text">Integrity</span>
            </h1>
            <div className="div-h max-w-xs mx-auto" />
          </div>

          <div className="afu d2 space-y-2">
            <p className="font-inter font-semibold leading-snug" style={{ fontSize: "clamp(.95rem,2.2vw,1.3rem)", color: "var(--sub)", letterSpacing: ".03em" }}>
              A Multimodal Deep Learning Approach for Detecting
              <span style={{ color: "var(--text)" }}> AI-Generated Content</span>
            </p>
            <p className="font-inter text-sm" style={{ color: "var(--dim)", letterSpacing: ".05em" }}>
              Combating Social Media Misinformation Through Precision-Level AI Analysis
            </p>
          </div>

          <div className="afu d3">
            <p className="font-inter text-[1.05rem] max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--sub)" }}>
              Tired of watching content and not knowing what's real?
              DeepIntegrity analyzes social media reels using state-of-the-art deep learning
              — detecting deepfakes with <span style={{ color: "var(--accent)" }}>timestamp-level precision</span>.
            </p>
          </div>

          <div className="afu d4 flex flex-wrap justify-center gap-3">
            {STATS.map(s => (
              <div key={s.l} className="glass rounded-xl px-4 py-2.5 text-center">
                <p className="font-orbitron font-bold text-[11px] tracking-wider" style={{ color: "var(--accent)" }}>{s.v}</p>
                <p className="font-mono text-[9px] mt-0.5" style={{ color: "var(--dim)" }}>{s.l}</p>
              </div>
            ))}
          </div>

          <div className="afu d5 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={onStart} className="btn btn-p px-12 py-4 rounded-xl text-[11px]">
              Launch Detection System →
            </button>
            <p className="font-mono text-[10px] tracking-wider" style={{ color: "var(--dim)" }}>No technical expertise required</p>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 float">
          <p className="font-mono text-[9px] tracking-[.2em]" style={{ color: "var(--dim)" }}>SCROLL</p>
          <div className="w-px h-9" style={{ background: "linear-gradient(to bottom,var(--accent),transparent)" }} />
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="pill pill-blue">Pipeline</span>
            <h2 className="font-orbitron font-bold text-[1.8rem] mt-2" style={{ color: "var(--text)" }}>How It Works</h2>
            <p className="font-inter text-sm max-w-lg mx-auto" style={{ color: "var(--sub)" }}>
              Four precise steps from raw social media content to a detailed deepfake detection report.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STEPS.map((s, i) => (
              <div key={s.n} className={`glass rounded-2xl p-5 space-y-3 corners afu d${i + 1}`}>
                <div className="flex items-center justify-between">
                  <span className="text-2xl float" style={{ animationDelay: `${i * .35}s` }}>{s.icon}</span>
                  <span className="font-orbitron font-bold text-[9px] tracking-widest" style={{ color: "var(--accent)" }}>{s.n}</span>
                </div>
                <p className="font-inter font-semibold text-[15px]" style={{ color: "var(--text)" }}>{s.t}</p>
                <p className="font-inter text-[13px] leading-relaxed" style={{ color: "var(--sub)" }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIMITATIONS ── */}
      <section className="py-24 px-6" style={{ background: "var(--bg2)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="pill pill-amber">Scope</span>
            <h2 className="font-orbitron font-bold text-[1.8rem] mt-2" style={{ color: "var(--text)" }}>Current Limitations</h2>
            <p className="font-inter text-sm max-w-lg mx-auto" style={{ color: "var(--sub)" }}>
              DeepIntegrity is purpose-built for specific use cases. Understanding these constraints ensures accurate results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LIMITS.map((l, i) => (
              <div key={l.t} className={`glass rounded-2xl p-6 flex gap-4 transition-colors hover:border-white/15 afu d${i + 1}`}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0" style={{ background: "var(--bg3)" }}>{l.icon}</div>
                <div>
                  <p className="font-inter font-semibold text-[15px]" style={{ color: "var(--text)" }}>{l.t}</p>
                  <p className="font-inter text-[13px] mt-1" style={{ color: "var(--sub)" }}>{l.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-xl mx-auto space-y-6">
          <h2 className="font-orbitron font-bold text-[1.8rem]" style={{ color: "var(--text)" }}>Ready to Detect?</h2>
          <p className="font-inter text-base" style={{ color: "var(--sub)" }}>Upload your first video and see DeepIntegrity in action.</p>
          <button onClick={onStart} className="btn btn-p px-12 py-4 rounded-xl">Launch System →</button>
        </div>
      </section>

      <footer className="py-6 px-6" style={{ borderTop: "1px solid var(--border)" }}>
        <p className="text-center font-mono text-[10px] tracking-widest" style={{ color: "var(--dim)" }}>
          DEEPINTEGRITY © 2025–2026 · AI-GENERATED CONTENT DETECTION SYSTEM
        </p>
      </footer>
    </div>
  )
}
