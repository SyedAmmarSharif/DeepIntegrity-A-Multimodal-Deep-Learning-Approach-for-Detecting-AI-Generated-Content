import { useEffect, useState } from "react"

const NAV_LINKS = [
  { label: "Features",     icon: "⚡", href: "features"     },
  { label: "How It Works", icon: "🔬", href: "how-it-works"  },
  { label: "Limitations",  icon: "⚠️",  href: "limitations"   },
  { label: "About",        icon: "📖", href: "about-section" },
]

const STATS = [
  { v: "7,000+",  l: "Deepfake videos reported on social media in 2023 alone" },
  { v: "96%",     l: "Of deepfake content targets real individuals without consent" },
  { v: "~2 Min",  l: "Average time to generate a convincing deepfake today" },
  { v: "9 in 10", l: "Security experts consider deepfakes a critical digital threat" },
]

const FEATURES = [
  { icon: "🎯", title: "Timestamp Precision",  desc: "Identifies exact start and end time of every manipulated segment in the video." },
  { icon: "🧠", title: "EfficientNetB5 Model", desc: "Trained on 100,000+ frames from FaceForensics++ and DFDC datasets." },
  { icon: "🔬", title: "MTCNN Face Detection", desc: "Detects and crops facial regions from every sampled frame before classification." },
  { icon: "📊", title: "Confidence Scoring",   desc: "Every verdict includes a confidence percentage so you know how certain the result is." },
  { icon: "📋", title: "PDF Report Export",    desc: "Download a full detection report with verdict, confidence, and all timestamp segments." },
  { icon: "🌐", title: "Social Media Focus",   desc: "Purpose-built for Instagram, Facebook, and X — where deepfakes spread fastest." },
]

const MANIPULATION_TYPES = [
  { name: "Deepfakes",         icon: "🎭", desc: "Identity swap using encoder-decoder neural networks",        color: "var(--fake)",   border: "rgba(248,113,113,0.2)"  },
  { name: "Face2Face",         icon: "🔄", desc: "Real-time facial reenactment and expression transfer",       color: "var(--accent)", border: "rgba(56,189,248,0.2)"   },
  { name: "FaceSwap",          icon: "👥", desc: "Computer graphics face replacement via 3D modeling",        color: "var(--accent2)",border: "rgba(129,140,248,0.2)"  },
  { name: "NeuralTextures",    icon: "🧬", desc: "Neural texture modification preserving head motion",        color: "var(--warn)",   border: "rgba(251,191,36,0.2)"   },
  { name: "DeepFakeDetection", icon: "🕵️", desc: "Large-scale high-resolution full face synthesis",          color: "var(--accent3)",border: "rgba(52,211,153,0.2)"   },
  { name: "FaceShifter",       icon: "⚡", desc: "High-fidelity face swapping preserving identity attributes",color: "#c084fc",       border: "rgba(192,132,252,0.2)"  },
]

const PIPELINE = [
  { n: "01", icon: "📤", t: "Upload",   d: "Drop a social media reel from Instagram, Facebook, or X (max 60s)" },
  { n: "02", icon: "🔬", t: "Extract",  d: "MTCNN detects and crops every facial region across sampled frames"  },
  { n: "03", icon: "🧠", t: "Classify", d: "EfficientNetB5 scores each frame for manipulation artifacts"        },
  { n: "04", icon: "📋", t: "Report",   d: "FAKE/REAL verdict with confidence score and exact timestamps"       },
]

const TECH_PILLS = [
  { v: "EfficientNetB5",           l: "Core Model"    },
  { v: "MTCNN",                    l: "Face Detection" },
  { v: "FF++ · DFDC · CelebDF V2", l: "Datasets"      },
  { v: "6 Types",                  l: "Manipulation"   },
  { v: "Timestamp",                l: "Precision"      },
]

export default function LandingPage({ onStart }) {
  const [activeSection, setActiveSection] = useState("")
  const [scrolled,      setScrolled]      = useState(false)
  const [navOpen,       setNavOpen]       = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      for (const l of NAV_LINKS) {
        const el = document.getElementById(l.href)
        if (el) {
          const r = el.getBoundingClientRect()
          if (r.top <= 120 && r.bottom >= 120) { setActiveSection(l.href); break }
        }
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    setNavOpen(false)
  }

  return (
    <div className="min-h-screen grid-bg" style={{ background: "var(--bg)" }}>

      {/* ── TOP BAR ── */}
      <div className="fixed top-0 inset-x-0 z-50 transition-all"
        style={{
          background:     scrolled ? "rgba(6,6,26,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom:   scrolled ? "1px solid var(--border)" : "none",
        }}>
        <div className="max-w-6xl mx-auto px-6 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-[6px] h-[6px] rounded-full pdot" style={{ background: "var(--real)" }}/>
            <span className="font-mono text-[9px] tracking-widest" style={{ color: "var(--dim)" }}>SYSTEM ACTIVE</span>
          </div>
          <span className="font-mono text-[9px] tracking-widest" style={{ color: "var(--dim)" }}>
            FINAL YEAR PROJECT · 2025–2026
          </span>
        </div>
      </div>

      {/* ── FLOATING NAV BUTTON (bottom-right) ── */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">

        {/* Nav panel — opens upward */}
        {navOpen && (
          <>
            {/* Backdrop */}
            <div className="fixed inset-0 z-[-1]" onClick={() => setNavOpen(false)} />

            <div className="rounded-2xl overflow-hidden shadow-2xl"
              style={{
                background: "rgba(10,10,32,0.97)",
                border: "1px solid rgba(56,189,248,0.2)",
                backdropFilter: "blur(24px)",
                minWidth: "220px",
              }}>
              {/* Panel header */}
              <div className="px-5 py-3 flex items-center gap-2"
                style={{ borderBottom: "1px solid rgba(56,189,248,0.1)" }}>
                <span className="w-[6px] h-[6px] rounded-full" style={{ background: "var(--accent)" }}/>
                <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--dim)" }}>
                  Navigate
                </span>
              </div>

              {/* Links */}
              <div className="p-2">
                {NAV_LINKS.map(l => {
                  const active = activeSection === l.href
                  return (
                    <button key={l.href} onClick={() => scrollTo(l.href)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-150 text-left"
                      style={{
                        background: active ? "rgba(56,189,248,0.1)" : "transparent",
                        border: active ? "1px solid rgba(56,189,248,0.2)" : "1px solid transparent",
                      }}>
                      <span className="text-base">{l.icon}</span>
                      <span className="font-inter font-semibold text-sm"
                        style={{ color: active ? "var(--accent)" : "var(--sub)" }}>
                        {l.label}
                      </span>
                      {active && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full"
                          style={{ background: "var(--accent)", boxShadow: "0 0 6px var(--accent)" }}/>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Quick launch */}
              <div className="px-3 pb-3">
                <button onClick={onStart}
                  className="w-full btn btn-p py-2.5 rounded-xl text-[11px]">
                  Launch System →
                </button>
              </div>
            </div>
          </>
        )}

        {/* Toggle button */}
        <button onClick={() => setNavOpen(o => !o)}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl font-inter font-semibold text-sm shadow-2xl transition-all duration-200"
          style={{
            background: navOpen ? "rgba(56,189,248,0.15)" : "rgba(10,10,32,0.95)",
            border: `1.5px solid ${navOpen ? "rgba(56,189,248,0.5)" : "rgba(56,189,248,0.2)"}`,
            backdropFilter: "blur(20px)",
            color: "var(--text)",
            boxShadow: navOpen ? "0 0 24px rgba(56,189,248,0.15)" : "0 8px 32px rgba(0,0,0,0.4)",
          }}>
          <span className="font-mono text-[11px] tracking-widest" style={{ color: "var(--accent)" }}>
            {navOpen ? "✕ Close" : "☰ Sections"}
          </span>
          {/* Active section indicator */}
          {activeSection && !navOpen && (
            <span className="font-inter text-xs" style={{ color: "var(--sub)" }}>
              · {NAV_LINKS.find(l => l.href === activeSection)?.label}
            </span>
          )}
        </button>
      </div>

      {/* ── HERO ── */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-12 relative overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
          style={{ background: "rgba(56,189,248,0.05)" }}/>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: "rgba(129,140,248,0.05)" }}/>

        <div className="relative text-center max-w-4xl mx-auto space-y-8">
          <div className="afu">
            <span className="pill pill-blue">
              <span className="w-[5px] h-[5px] rounded-full pdot" style={{ background: "var(--accent)" }}/>
              Deepfake &amp; AI Content Detection
            </span>
          </div>

          <div className="afu d1 space-y-3">
            <h1 className="font-orbitron font-black leading-none text-center"
              style={{ fontSize: "clamp(3.5rem,11vw,8.5rem)", letterSpacing: "-0.02em" }}>
              <span style={{ color: "var(--text)" }}>Deep</span>
              <span style={{ background: "linear-gradient(135deg,#38bdf8,#818cf8)",
                             WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Integrity
              </span>
            </h1>
            <div className="div-h max-w-xs mx-auto"/>
          </div>

          <div className="afu d2 space-y-2 text-center">
            <p className="font-inter font-semibold leading-snug"
              style={{ fontSize: "clamp(.9rem,2vw,1.2rem)", color: "var(--sub)", letterSpacing: ".03em" }}>
              A Multimodal Deep Learning Approach for Detecting
              <span style={{ color: "var(--text)" }}> AI-Generated Content</span>
            </p>
            <p className="font-inter text-sm" style={{ color: "var(--dim)", letterSpacing: ".05em" }}>
              Combating Social Media Misinformation Through Precision-Level AI Analysis
            </p>
          </div>

          <div className="afu d3 text-center">
            <p className="font-inter text-base max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--sub)" }}>
              Tired of watching content and not knowing what's real?
              DeepIntegrity analyzes social media reels using state-of-the-art deep learning
              — detecting deepfakes with{" "}
              <span style={{ color: "var(--accent)" }}>timestamp-level precision</span>.
            </p>
          </div>

          <div className="afu d4 flex flex-wrap justify-center gap-3">
            {TECH_PILLS.map(s => (
              <div key={s.l} className="glass rounded-xl px-4 py-2.5 text-center">
                <p className="font-orbitron font-bold text-[11px] tracking-wider" style={{ color: "var(--accent)" }}>{s.v}</p>
                <p className="font-mono text-[9px] mt-0.5" style={{ color: "var(--dim)" }}>{s.l}</p>
              </div>
            ))}
          </div>

          <div className="afu d5 flex justify-center">
            <button onClick={onStart} className="btn btn-p px-14 py-4 rounded-xl text-[11px]">
              Launch Detection System →
            </button>
          </div>
        </div>
      </section>

      {/* ── PROBLEM STATS ── */}
      <section className="py-24 px-6" style={{ background: "var(--bg2)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <span className="pill pill-red">The Problem</span>
              <h2 className="font-orbitron font-bold text-[1.8rem]" style={{ color: "var(--text)" }}>
                The Deepfake Epidemic
              </h2>
              <p className="font-inter text-base leading-relaxed" style={{ color: "var(--sub)" }}>
                AI-generated content is spreading faster than platforms can moderate.
                Deepfakes are being used to spread misinformation, harass individuals,
                and manipulate public opinion at an unprecedented scale.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {STATS.map((s,i) => (
                  <div key={i} className="glass rounded-xl p-4 space-y-1">
                    <p className="font-orbitron font-black text-2xl"
                      style={{ background: "linear-gradient(135deg,#f87171,#818cf8)",
                               WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                      {s.v}
                    </p>
                    <p className="font-inter text-xs leading-snug" style={{ color: "var(--sub)" }}>{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl flex items-center justify-center"
              style={{ height: "320px", background: "var(--bg3)", border: "1px solid var(--border)" }}>
              <div className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{ background: "radial-gradient(circle at 50% 50%, rgba(56,189,248,0.06) 0%, transparent 70%)" }}/>
              <div className="grid grid-cols-3 gap-5 relative z-10 p-8">
                {["📸","🎬","🐦","💬","📱","🌐","🔴","⚡","🎵"].map((e,i) => (
                  <div key={i} className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl glass">
                    {e}
                  </div>
                ))}
              </div>
              <div className="absolute bottom-4 left-4">
                <p className="font-mono text-[10px] tracking-wider" style={{ color: "var(--accent)" }}>
                  SOCIAL MEDIA THREAT LANDSCAPE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="pill pill-blue">Features</span>
            <h2 className="font-orbitron font-bold text-[1.8rem] mt-2" style={{ color: "var(--text)" }}>
              What DeepIntegrity Does
            </h2>
            <p className="font-inter text-base max-w-xl mx-auto" style={{ color: "var(--sub)" }}>
              A complete deepfake detection pipeline built for real-world social media content.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f,i) => (
              <div key={f.title}
                className={`glass rounded-2xl p-6 space-y-3 transition-all hover:border-white/15 hover:scale-[1.02] afu d${(i%4)+1}`}>
                <span className="text-3xl">{f.icon}</span>
                <p className="font-inter font-bold text-base" style={{ color: "var(--text)" }}>{f.title}</p>
                <p className="font-inter text-sm leading-relaxed" style={{ color: "var(--sub)" }}>{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 relative rounded-2xl overflow-hidden flex items-center justify-between px-10"
            style={{ height: "180px",
                     background: "linear-gradient(135deg,rgba(56,189,248,0.06),rgba(129,140,248,0.04))",
                     border: "1px solid rgba(56,189,248,0.12)" }}>
            <div className="space-y-2">
              <p className="font-orbitron font-bold text-xl" style={{ color: "var(--text)" }}>
                Trained on 100,000+ Frames
              </p>
              <p className="font-inter text-sm" style={{ color: "var(--sub)" }}>
                FaceForensics++ and DFDC — two of the largest deepfake benchmarks in the world.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-6">
              {[
                { label: "FF++",       color: "var(--accent)"  },
                { label: "DFDC",       color: "var(--accent2)" },
                { label: "CelebDF V2", color: "var(--accent3)" },
              ].map(d => (
                <div key={d.label} className="text-center space-y-1">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center font-orbitron font-bold text-[11px]"
                    style={{ background: "var(--bg3)", color: d.color, border: `1px solid ${d.color}33` }}>
                    {d.label}
                  </div>
                  <p className="font-mono text-[9px]" style={{ color: "var(--dim)" }}>Dataset</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MANIPULATION TYPES ── */}
      <section className="py-24 px-6" style={{ background: "var(--bg2)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="pill pill-amber">Coverage</span>
            <h2 className="font-orbitron font-bold text-[1.8rem] mt-2" style={{ color: "var(--text)" }}>
              6 Manipulation Types Detected
            </h2>
            <p className="font-inter text-base max-w-xl mx-auto" style={{ color: "var(--sub)" }}>
              Covers every major deepfake technique from FaceForensics++.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MANIPULATION_TYPES.map((m,i) => (
              <div key={m.name}
                className={`glass rounded-2xl p-6 space-y-3 transition-all hover:scale-[1.02] afu d${(i%4)+1}`}
                style={{ border: `1px solid ${m.border}` }}>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{m.icon}</span>
                  <span className="font-orbitron font-bold text-[9px] tracking-widest" style={{ color: m.color }}>
                    TYPE {String(i+1).padStart(2,"0")}
                  </span>
                </div>
                <p className="font-inter font-bold text-base" style={{ color: "var(--text)" }}>{m.name}</p>
                <p className="font-inter text-sm leading-relaxed" style={{ color: "var(--sub)" }}>{m.desc}</p>
                <div className="h-[2px] rounded-full"
                  style={{ background: `linear-gradient(90deg,${m.color},transparent)`, opacity: 0.4 }}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="pill pill-blue">Pipeline</span>
            <h2 className="font-orbitron font-bold text-[1.8rem] mt-2" style={{ color: "var(--text)" }}>
              How It Works
            </h2>
            <p className="font-inter text-base max-w-lg mx-auto" style={{ color: "var(--sub)" }}>
              Four precise steps from raw social media content to a detailed deepfake detection report.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {PIPELINE.map((s,i) => (
              <div key={s.n} className={`glass rounded-2xl p-5 space-y-3 corners afu d${i+1}`}>
                <div className="flex items-center justify-between">
                  <span className="text-2xl float" style={{ animationDelay: `${i*.35}s` }}>{s.icon}</span>
                  <span className="font-orbitron font-bold text-[9px] tracking-widest" style={{ color: "var(--accent)" }}>{s.n}</span>
                </div>
                <p className="font-inter font-semibold text-base" style={{ color: "var(--text)" }}>{s.t}</p>
                <p className="font-inter text-sm leading-relaxed" style={{ color: "var(--sub)" }}>{s.d}</p>
              </div>
            ))}
          </div>
          <div className="relative rounded-2xl flex items-center justify-center overflow-hidden"
            style={{ height: "160px",
                     background: "linear-gradient(135deg,rgba(56,189,248,0.05),rgba(129,140,248,0.05))",
                     border: "1px solid rgba(56,189,248,0.1)" }}>
            <div className="text-center space-y-2 relative z-10">
              <p className="font-orbitron font-black text-2xl" style={{ color: "var(--accent)" }}>
                MTCNN + EfficientNetB5
              </p>
              <p className="font-inter text-sm" style={{ color: "var(--sub)" }}>
                Dual-model architecture for face detection and deepfake classification
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIMITATIONS ── */}
      <section id="limitations" className="py-24 px-6" style={{ background: "var(--bg2)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="pill pill-amber">Scope</span>
            <h2 className="font-orbitron font-bold text-[1.8rem] mt-2" style={{ color: "var(--text)" }}>
              Current Limitations
            </h2>
            <p className="font-inter text-base max-w-lg mx-auto" style={{ color: "var(--sub)" }}>
              DeepIntegrity is purpose-built for specific use cases.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon:"🌐", t:"Platform Specific",   d:"Instagram, Facebook, and X (Twitter) only" },
              { icon:"⏱",  t:"60-Second Limit",     d:"Videos must not exceed 60 seconds in length" },
              { icon:"👤", t:"Human Face Required", d:"CGI, animated, and non-face videos are not supported" },
              { icon:"📶", t:"Public Content Only", d:"URLs must be publicly accessible to be analyzed" },
            ].map((l,i) => (
              <div key={l.t}
                className={`glass rounded-2xl p-6 flex gap-4 transition-colors hover:border-white/15 afu d${i+1}`}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{ background: "var(--bg3)" }}>{l.icon}</div>
                <div>
                  <p className="font-inter font-semibold text-base" style={{ color: "var(--text)" }}>{l.t}</p>
                  <p className="font-inter text-sm mt-1" style={{ color: "var(--sub)" }}>{l.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about-section" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <span className="pill pill-blue">About</span>
            <h2 className="font-orbitron font-bold text-[1.8rem] mt-2" style={{ color: "var(--text)" }}>
              About This Project
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <p className="font-inter text-base leading-relaxed" style={{ color: "var(--sub)" }}>
                DeepIntegrity is a Final Year Design Project addressing the growing threat of
                AI-generated deepfake content on social media platforms.
              </p>
              <p className="font-inter text-base leading-relaxed" style={{ color: "var(--sub)" }}>
                Using a multimodal pipeline combining MTCNN face detection and EfficientNetB5
                classification, the system analyzes video reels frame-by-frame and provides
                timestamp-level deepfake detection results.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { l: "Architecture", v: "EfficientNetB5 + MTCNN" },
                  { l: "Datasets",     v: "FF++ + DFDC"             },
                  { l: "Backend",      v: "Python FastAPI"           },
                  { l: "Database",     v: "MongoDB Atlas"            },
                  { l: "Frontend",     v: "React.js + Tailwind"      },
                  { l: "Deployment",   v: "Vercel + Render"          },
                ].map(x => (
                  <div key={x.l} className="glass rounded-xl p-3">
                    <p className="font-mono text-[9px] uppercase tracking-widest mb-0.5" style={{ color: "var(--dim)" }}>{x.l}</p>
                    <p className="font-inter font-semibold text-sm" style={{ color: "var(--accent)" }}>{x.v}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <p className="font-orbitron font-bold text-sm uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                SDG Alignment
              </p>
              {[
                { code: "SDG 04", title: "Quality Education",    desc: "Improving digital literacy and critical thinking" },
                { code: "SDG 09", title: "Industry & Innovation",desc: "Leveraging AI for innovative real-world solutions" },
                { code: "SDG 16", title: "Peace & Justice",      desc: "Promoting trustworthy digital environments"        },
              ].map(s => (
                <div key={s.code} className="glass rounded-xl p-4 flex gap-4">
                  <span className="pill pill-blue shrink-0">{s.code}</span>
                  <div>
                    <p className="font-inter font-semibold text-sm" style={{ color: "var(--text)" }}>{s.title}</p>
                    <p className="font-inter text-xs mt-0.5" style={{ color: "var(--sub)" }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 text-center" style={{ background: "var(--bg2)" }}>
        <div className="max-w-xl mx-auto space-y-6">
          <h2 className="font-orbitron font-bold text-[1.8rem]" style={{ color: "var(--text)" }}>
            Ready to Detect?
          </h2>
          <p className="font-inter text-base" style={{ color: "var(--sub)" }}>
            Upload your first video and see DeepIntegrity in action.
          </p>
          <button onClick={onStart} className="btn btn-p px-12 py-4 rounded-xl">
            Launch System →
          </button>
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
