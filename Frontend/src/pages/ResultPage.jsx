import { useEffect } from "react"

function saveReport(result) {
  const fake = result.verdict === "FAKE"
  const color = fake ? "#f87171" : "#34d399"
  const bgCard = fake ? "rgba(248,113,113,0.08)" : "rgba(52,211,153,0.08)"
  const borderCard = fake ? "rgba(248,113,113,0.25)" : "rgba(52,211,153,0.25)"
  const date = new Date().toLocaleString()

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<title>DeepIntegrity Report</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{background:#06061a;color:#f0f0ff;font-family:'Inter',sans-serif;min-height:100vh;padding:2.5rem}
  h1{font-family:'Orbitron',sans-serif;font-weight:900;font-size:2.2rem;letter-spacing:-.01em;background:linear-gradient(135deg,#38bdf8,#818cf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .sub{font-family:'JetBrains Mono',monospace;font-size:.65rem;letter-spacing:.1em;color:rgba(240,240,255,0.35);text-transform:uppercase;margin-top:.3rem}
  .divider{height:1px;background:linear-gradient(90deg,transparent,rgba(120,100,255,0.25),transparent);margin:1.5rem 0}
  .verdict-box{background:${bgCard};border:1px solid ${borderCard};border-radius:16px;padding:2.5rem;text-align:center;margin:1.5rem 0}
  .verdict-label{font-family:'JetBrains Mono',monospace;font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;color:rgba(240,240,255,0.35);margin-bottom:.5rem}
  .verdict-text{font-family:'Orbitron',sans-serif;font-weight:900;font-size:4.5rem;color:${color};line-height:1}
  .verdict-sub{font-family:'Inter',sans-serif;font-size:.9rem;color:rgba(240,240,255,0.5);margin-top:.75rem}
  .conf-row{display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:.75rem;color:rgba(240,240,255,0.45);margin-top:1.2rem;margin-bottom:.4rem}
  .conf-bar{height:4px;background:#111130;border-radius:2px;overflow:hidden;max-width:320px;margin:0 auto}
  .conf-fill{height:100%;background:${color};border-radius:2px}
  .info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin:1.5rem 0}
  .info-card{background:rgba(255,255,255,0.025);border:1px solid rgba(120,100,255,0.1);border-radius:12px;padding:1rem}
  .info-label{font-family:'JetBrains Mono',monospace;font-size:.58rem;letter-spacing:.1em;text-transform:uppercase;color:rgba(240,240,255,0.25);margin-bottom:.4rem}
  .info-val{font-family:'Inter',sans-serif;font-weight:600;font-size:.85rem;color:#f0f0ff}
  .section-title{font-family:'Orbitron',sans-serif;font-weight:700;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:#38bdf8;margin-bottom:.75rem}
  .ts-row{background:rgba(248,113,113,0.06);border:1px solid rgba(248,113,113,0.15);border-radius:10px;padding:.9rem 1.2rem;display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem}
  .ts-num{background:rgba(248,113,113,0.14);color:#f87171;font-family:'Orbitron',sans-serif;font-weight:700;font-size:.65rem;border-radius:6px;width:26px;height:26px;display:flex;align-items:center;justify-content:center}
  .ts-time{font-family:'JetBrains Mono',monospace;font-size:.82rem;color:#f0f0ff;font-weight:500}
  .ts-dur{font-family:'JetBrains Mono',monospace;font-size:.65rem;color:rgba(240,240,255,0.35);margin-top:.2rem}
  .ts-conf{font-family:'Orbitron',sans-serif;font-weight:700;font-size:.82rem;color:#f87171}
  .warn-box{background:rgba(251,191,36,0.07);border:1px solid rgba(251,191,36,0.18);border-radius:10px;padding:.9rem 1.2rem;font-size:.82rem;color:#fbbf24;margin:1rem 0}
  .footer{margin-top:2rem;padding-top:1rem;border-top:1px solid rgba(120,100,255,0.1);display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:.6rem;color:rgba(240,240,255,0.2);letter-spacing:.08em}
</style>
</head>
<body>
  <div style="display:flex;justify-content:space-between;align-items:flex-start">
    <div>
      <h1>DeepIntegrity</h1>
      <p class="sub">AI-Generated Content Detection Report</p>
    </div>
    <div style="text-align:right">
      <p class="sub">${date}</p>
      <p class="sub">Result ID: ${result.result_id?.slice(-10) || "—"}</p>
    </div>
  </div>

  <div class="divider"/>

  <div class="verdict-box">
    <p class="verdict-label">Detection Verdict</p>
    <p class="verdict-text">${result.verdict}</p>
    <p class="verdict-sub">${fake ? "AI-generated or deepfake manipulation detected" : "No deepfake manipulation detected in this content"}</p>
    <div class="conf-row" style="max-width:320px;margin:1.2rem auto 0">
      <span>Confidence</span><span style="color:${color};font-weight:600">${result.confidence}</span>
    </div>
    <div class="conf-bar">
      <div class="conf-fill" style="width:${parseFloat(result.confidence)}%"></div>
    </div>
  </div>

  <div class="info-grid">
    <div class="info-card">
      <p class="info-label">Filename</p>
      <p class="info-val">${result.filename?.length > 28 ? result.filename.slice(0, 28) + "…" : result.filename || "—"}</p>
    </div>
    <div class="info-card">
      <p class="info-label">Content Type</p>
      <p class="info-val">${result.content_type || "Video"}</p>
    </div>
    <div class="info-card">
      <p class="info-label">Model</p>
      <p class="info-val">EfficientNetB5</p>
    </div>
  </div>

  ${result.warning ? `<div class="warn-box">⚠ ${result.warning}</div>` : ""}

  ${result.timestamps?.length > 0 && result.verdict === "FAKE" ? `
  <div class="divider"/>
  <p class="section-title">Manipulated Segments — ${result.timestamps.length} found</p>
  ${result.timestamps.map((ts, i) => `
    <div class="ts-row">
      <div style="display:flex;align-items:center;gap:12px">
        <div class="ts-num">${i + 1}</div>
        <div>
          <p class="ts-time">${ts.start.toFixed(2)}s → ${ts.end.toFixed(2)}s</p>
          <p class="ts-dur">Duration: ${(ts.end - ts.start).toFixed(2)}s</p>
        </div>
      </div>
      <div>
        <p class="ts-conf">${ts.confidence}%</p>
        <p class="ts-dur" style="text-align:right">confidence</p>
      </div>
    </div>
  `).join("")}
  ` : `
  <div class="divider"/>
  <p class="section-title">Timestamp Analysis</p>
  <p style="font-family:'Inter',sans-serif;font-size:.85rem;color:rgba(240,240,255,0.4)">
    ${fake ? "Manipulation detected across multiple frames — no isolated segments identified." : "No manipulated segments detected."}
  </p>
  `}

  <div class="footer">
    <span>DEEPINTEGRITY · AI CONTENT DETECTION SYSTEM</span>
    <span>EfficientNetB5 + MTCNN · FaceForensics++ + DFDC</span>
  </div>
</body>
</html>`

  const blob = new Blob([html], { type: "text/html;charset=utf-8" })
  const url  = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href     = url
  link.download = `DeepIntegrity_Report_${Date.now()}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}

export default function ResultPage({ result, onBack }) {
  const fake = result.verdict === "FAKE"
  const conf = parseFloat(result.confidence)
  const hasTS = result.timestamps?.length > 0

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 space-y-5 afu">

      <button onClick={onBack}
        className="flex items-center gap-2 font-inter font-medium text-sm transition-colors hover:text-white"
        style={{ color: "var(--sub)" }}>
        ← Back to Analyzer
      </button>

      {/* VERDICT */}
      <div className={`rounded-2xl p-9 text-center space-y-6 relative overflow-hidden ${fake ? "glow-fake" : "glow-real"}`}
        style={{
          background: fake ? "linear-gradient(135deg,rgba(248,113,113,0.07),rgba(248,113,113,0.02))" : "linear-gradient(135deg,rgba(52,211,153,0.07),rgba(52,211,153,0.02))",
          border: `1px solid ${fake ? "rgba(248,113,113,0.22)" : "rgba(52,211,153,0.22)"}`,
        }}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{ backgroundImage: `radial-gradient(circle at 50% 0%,${fake ? "#f87171" : "#34d399"} 0%,transparent 65%)` }} />
        <div className="relative space-y-5">
          <div className="text-6xl float">{fake ? "⚠️" : "✅"}</div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: "var(--dim)" }}>Detection Verdict</p>
            <h2 className={`font-orbitron font-black ${fake ? "grad-text-fake" : "grad-text-real"}`}
              style={{ fontSize: "5rem", lineHeight: 1 }}>
              {result.verdict}
            </h2>
            <p className="font-inter text-sm mt-2" style={{ color: "var(--sub)" }}>
              {fake ? "AI-generated or deepfake manipulation detected" : "No deepfake manipulation detected in this content"}
            </p>
          </div>
          <div className="max-w-sm mx-auto space-y-2">
            <div className="flex justify-between font-mono text-[11px]" style={{ color: "var(--sub)" }}>
              <span>Confidence</span>
              <span className="font-semibold" style={{ color: fake ? "var(--fake)" : "var(--real)" }}>{result.confidence}</span>
            </div>
            <div className="h-[3px] rounded-full overflow-hidden" style={{ background: "var(--bg4)" }}>
              <div className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${conf}%`, background: fake ? "linear-gradient(90deg,#f87171,#fb923c)" : "linear-gradient(90deg,#34d399,#38bdf8)" }} />
            </div>
          </div>
        </div>
      </div>

      {/* INFO */}
      <div className="glass rounded-2xl p-5 grid grid-cols-3 gap-5">
        {[
          { l: "Filename", v: result.filename?.length > 26 ? result.filename.slice(0, 26) + "…" : result.filename },
          { l: "Content Type", v: result.content_type || "Video" },
          { l: "Result ID", v: result.result_id?.slice(-10) || "—" },
        ].map(x => (
          <div key={x.l}>
            <p className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: "var(--dim)" }}>{x.l}</p>
            <p className="font-inter font-semibold text-sm truncate" style={{ color: "var(--text)" }}>{x.v}</p>
          </div>
        ))}
      </div>

      {/* WARNING */}
      {result.warning && (
        <div className="rounded-xl px-5 py-4 flex gap-3 afi"
          style={{ background: "rgba(251,191,36,0.07)", border: "1px solid rgba(251,191,36,0.18)" }}>
          <span className="shrink-0">⚠️</span>
          <p className="font-inter text-sm leading-relaxed" style={{ color: "var(--warn)" }}>{result.warning}</p>
        </div>
      )}

      {/* TIMESTAMPS */}
      {hasTS && fake && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-orbitron font-bold text-[11px] uppercase tracking-widest" style={{ color: "var(--text)" }}>
              Manipulated Segments
            </h3>
            <span className="pill pill-red">{result.timestamps.length} found</span>
          </div>
          <div className="space-y-2">
            {result.timestamps.map((ts, i) => (
              <div key={i} className="rounded-xl px-5 py-4 flex items-center justify-between"
                style={{ background: "rgba(248,113,113,0.05)", border: "1px solid rgba(248,113,113,0.14)" }}>
                <div className="flex items-center gap-4">
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center font-orbitron font-bold text-[10px]"
                    style={{ background: "rgba(248,113,113,0.12)", color: "var(--fake)" }}>{i + 1}</span>
                  <div>
                    <p className="font-inter font-semibold text-sm" style={{ color: "var(--text)" }}>
                      {ts.start.toFixed(2)}s → {ts.end.toFixed(2)}s
                    </p>
                    <p className="font-mono text-[10px]" style={{ color: "var(--sub)" }}>
                      Duration: {(ts.end - ts.start).toFixed(2)}s
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-orbitron font-bold text-sm" style={{ color: "var(--fake)" }}>{ts.confidence}%</p>
                  <p className="font-mono text-[10px]" style={{ color: "var(--dim)" }}>confidence</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!hasTS && fake && (
        <div className="glass rounded-xl px-5 py-4">
          <p className="font-inter text-sm" style={{ color: "var(--sub)" }}>
            Manipulation detected across multiple frames — no isolated timestamp segments identified.
          </p>
        </div>
      )}

      {/* ACTIONS */}
      <div className="grid grid-cols-2 gap-3">
        <button onClick={onBack} className="btn btn-s py-4 rounded-xl">Analyze Another</button>
        <button onClick={() => saveReport(result)} className="btn btn-p py-4 rounded-xl">
          Save Report as PDF
        </button>
      </div>
    </div>
  )
}
