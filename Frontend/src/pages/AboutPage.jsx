const TECH = [
  { layer: "Frontend",   items: ["React.js", "Tailwind CSS", "Vite"],                  c: "var(--accent)" },
  { layer: "Backend",    items: ["Python", "FastAPI", "Uvicorn"],                       c: "var(--accent2)" },
  { layer: "AI / ML",    items: ["TensorFlow", "EfficientNetB5", "MTCNN", "OpenCV"],   c: "var(--accent3)" },
  { layer: "Database",   items: ["MongoDB Atlas"],                                      c: "var(--warn)" },
  { layer: "Datasets",   items: ["FaceForensics++", "DFDC", "CIFAKE"],                 c: "var(--sub)" },
  { layer: "Deployment", items: ["Vercel (Frontend)", "Render (Backend)"],             c: "var(--sub)" },
]

const PAPERS = [
  { n: "01", t: "Unmasking Deep Fakes: Leveraging Deep Learning for Video Authenticity Detection", a: "Fakhar Abbas et al.", year: "2025", tech: "MTCNN + EfficientNetB5 + DFDC" },
  { n: "02", t: "FaceForensics++: Learning to Detect Manipulated Facial Images", a: "Rossler et al.", year: "2019", tech: "Core benchmark dataset" },
  { n: "03", t: "Deepfake Video Detection Based on EfficientNet-V2 Network", a: "Deng, Suo, Li", year: "2022", tech: "EfficientNet on FaceForensics++" },
  { n: "04", t: "Comprehensive Evaluation of Deepfake Detection Models", a: "Wang et al.", year: "2025", tech: "DFDC + FaceForensics++" },
  { n: "05", t: "Towards Unified Multimodal Misinformation Detection in Social Media", a: "Multiple Authors", year: "2025", tech: "Social media AI content detection" },
]

const SDGS = [
  { code: "SDG 04", title: "Quality Education", desc: "Improves digital literacy and critical thinking in online content consumption" },
  { code: "SDG 09", title: "Industry & Innovation", desc: "Leverages advanced AI to build innovative solutions for real-world misinformation" },
  { code: "SDG 16", title: "Peace & Justice", desc: "Promotes trustworthy digital environments by detecting deepfakes and fake media" },
]

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-16">

      {/* HEADER */}
      <div className="afu">
        <span className="pill pill-blue mb-3 inline-block">About</span>
        <h1 className="font-orbitron font-bold text-[1.8rem]" style={{ color: "var(--text)" }}>About DeepIntegrity</h1>
        <p className="font-inter text-sm mt-3 max-w-2xl leading-relaxed" style={{ color: "var(--sub)" }}>
          DeepIntegrity is a multimodal deep learning system designed to detect AI-generated and deepfake
          content across social media platforms. It combines MTCNN face detection with EfficientNetB5
          classification to deliver timestamp-level precision on video reels.
        </p>
      </div>

      <div className="div-h" />

      {/* PROJECT INFO */}
      <div className="afu d1 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="glass rounded-2xl p-7 space-y-4">
          <p className="font-orbitron font-bold text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>System Details</p>
          {[
            { l: "Project Type", v: "Final Year Design Project" },
            { l: "Domain", v: "AI · GV · HCI · IS · PBD" },
            { l: "Architecture", v: "EfficientNetB5 + MTCNN" },
            { l: "Training Data", v: "FaceForensics++ + DFDC" },
            { l: "Backend", v: "Python FastAPI" },
            { l: "Database", v: "MongoDB Atlas" },
            { l: "Deployment", v: "Vercel + Render" },
          ].map(x => (
            <div key={x.l} className="flex justify-between items-start gap-4">
              <span className="font-inter text-sm" style={{ color: "var(--sub)" }}>{x.l}</span>
              <span className="font-inter font-semibold text-sm text-right" style={{ color: "var(--text)" }}>{x.v}</span>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-7 space-y-4">
          <p className="font-orbitron font-bold text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>Expected Performance</p>
          <div className="space-y-6">
            <div className="text-center py-4">
              <p className="font-orbitron font-black text-5xl grad-text">70%+</p>
              <p className="font-inter font-semibold text-sm mt-2" style={{ color: "var(--text)" }}>Detection Accuracy</p>
              <p className="font-inter text-xs mt-1" style={{ color: "var(--sub)" }}>Image and video classification across all manipulation types</p>
            </div>
            <div className="div-h" />
            <div className="text-center py-4">
              <p className="font-orbitron font-black text-5xl grad-text">75%</p>
              <p className="font-inter font-semibold text-sm mt-2" style={{ color: "var(--text)" }}>Timestamp Precision</p>
              <p className="font-inter text-xs mt-1" style={{ color: "var(--sub)" }}>Exact identification of manipulated video segments</p>
            </div>
          </div>
        </div>
      </div>

      {/* TECH STACK */}
      <div className="afu d2 space-y-6">
        <div>
          <span className="pill pill-blue mb-3 inline-block">Technology</span>
          <h2 className="font-orbitron font-bold text-[1.5rem]" style={{ color: "var(--text)" }}>Tech Stack</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TECH.map(t => (
            <div key={t.layer} className="glass rounded-2xl p-5">
              <p className="font-orbitron font-bold text-[10px] uppercase tracking-widest mb-3" style={{ color: t.c }}>{t.layer}</p>
              <div className="flex flex-wrap gap-2">
                {t.items.map(i => <span key={i} className="pill pill-dim">{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RESEARCH PAPERS */}
      <div className="afu d3 space-y-6">
        <div>
          <span className="pill pill-blue mb-3 inline-block">Research</span>
          <h2 className="font-orbitron font-bold text-[1.5rem]" style={{ color: "var(--text)" }}>Key References</h2>
        </div>
        <div className="space-y-3">
          {PAPERS.map(p => (
            <div key={p.n} className="glass rounded-xl p-5 flex gap-5 transition-all hover:border-white/15">
              <span className="font-orbitron font-black text-sm shrink-0 mt-0.5" style={{ color: "var(--accent)" }}>{p.n}</span>
              <div className="space-y-1.5">
                <p className="font-inter font-semibold text-sm" style={{ color: "var(--text)" }}>{p.t}</p>
                <p className="font-inter text-xs" style={{ color: "var(--sub)" }}>{p.a} · {p.year}</p>
                <span className="pill pill-dim">{p.tech}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SDG */}
      <div className="afu d4 space-y-6">
        <div>
          <span className="pill pill-blue mb-3 inline-block">Impact</span>
          <h2 className="font-orbitron font-bold text-[1.5rem]" style={{ color: "var(--text)" }}>SDG Alignment</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SDGS.map(s => (
            <div key={s.code} className="glass rounded-2xl p-6 space-y-3">
              <span className="pill pill-blue">{s.code}</span>
              <p className="font-inter font-semibold text-sm" style={{ color: "var(--text)" }}>{s.title}</p>
              <p className="font-inter text-xs leading-relaxed" style={{ color: "var(--sub)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
