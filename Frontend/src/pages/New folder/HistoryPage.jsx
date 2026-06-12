import { useState, useEffect } from "react"
import { getResults } from "../api"

export default function HistoryPage() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState("all")
  const [clearing, setClearing] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)

  useEffect(() => {
    getResults()
      .then(d => setResults(d.results || []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const handleClear = async () => {
    if (!confirmClear) { setConfirmClear(true); return }
    setClearing(true)
    try {
      await fetch(`${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"}/results`, { method: "DELETE" })
      setResults([])
      setFilter("all")
    } catch {
      // If endpoint not available, just clear locally
      setResults([])
    } finally {
      setClearing(false)
      setConfirmClear(false)
    }
  }

  const filtered = filter === "all" ? results : results.filter(r => r.verdict === filter.toUpperCase())
  const fakes = results.filter(r => r.verdict === "FAKE").length
  const reals = results.filter(r => r.verdict === "REAL").length

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10 afu flex items-start justify-between">
        <div>
          <span className="pill pill-blue mb-3 inline-block">History</span>
          <h1 className="font-orbitron font-bold text-[1.8rem]" style={{ color: "var(--text)" }}>Past Detections</h1>
        </div>
        {results.length > 0 && (
          <button
            onClick={handleClear}
            disabled={clearing}
            className="btn-danger px-4 py-2 rounded-xl mt-6"
          >
            {clearing ? "Clearing..." : confirmClear ? "Confirm Clear?" : "Clear History"}
          </button>
        )}
      </div>

      {confirmClear && (
        <div className="mb-6 rounded-xl px-5 py-4 flex items-center justify-between afi"
          style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.2)" }}>
          <p className="font-inter text-sm" style={{ color: "var(--fake)" }}>
            This will permanently delete all {results.length} detection records.
          </p>
          <button onClick={() => setConfirmClear(false)}
            className="font-inter text-xs ml-4 transition-colors hover:text-white"
            style={{ color: "var(--sub)" }}>
            Cancel
          </button>
        </div>
      )}

      {!loading && !error && results.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8 afu d1">
          {[
            { l: "Total Analyzed", v: results.length, c: "var(--accent)" },
            { l: "Fake Detected", v: fakes, c: "var(--fake)" },
            { l: "Real Content", v: reals, c: "var(--real)" },
          ].map(s => (
            <div key={s.l} className="glass rounded-2xl p-5 text-center">
              <p className="font-orbitron font-black text-4xl" style={{ color: s.c }}>{s.v}</p>
              <p className="font-inter text-xs uppercase tracking-widest mt-1" style={{ color: "var(--sub)" }}>{s.l}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="flex gap-2 mb-6 afu d2">
          {["all", "fake", "real"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-4 py-2 rounded-xl font-inter font-semibold text-[13px] uppercase tracking-wider transition-all"
              style={{
                background: filter === f ? (f === "fake" ? "rgba(248,113,113,0.12)" : f === "real" ? "rgba(52,211,153,0.12)" : "rgba(56,189,248,0.12)") : "var(--bg3)",
                color: filter === f ? (f === "fake" ? "var(--fake)" : f === "real" ? "var(--real)" : "var(--accent)") : "var(--sub)",
                border: `1px solid ${filter === f ? (f === "fake" ? "rgba(248,113,113,0.25)" : f === "real" ? "rgba(52,211,153,0.25)" : "rgba(56,189,248,0.25)") : "var(--border)"}`,
              }}>
              {f}{f !== "all" && ` (${f === "fake" ? fakes : reals})`}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center gap-4 py-24">
          <div className="w-9 h-9 border-2 border-transparent rounded-full spin" style={{ borderTopColor: "var(--accent)", borderRightColor: "var(--accent2)" }} />
          <p className="font-orbitron text-[10px] uppercase tracking-widest" style={{ color: "var(--sub)" }}>Loading...</p>
        </div>
      ) : error ? (
        <div className="rounded-xl px-5 py-4" style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.18)" }}>
          <p className="font-inter text-sm" style={{ color: "var(--fake)" }}>{error}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 space-y-3 afi">
          <div className="text-5xl float">📭</div>
          <p className="font-orbitron font-bold text-sm" style={{ color: "var(--sub)" }}>
            {filter === "all" ? "No analyses yet" : `No ${filter} results`}
          </p>
          <p className="font-inter text-sm" style={{ color: "var(--dim)" }}>Upload a video to get started</p>
        </div>
      ) : (
        <div className="space-y-2 afu d2">
          {filtered.map((r, i) => {
            const fake = r.verdict === "FAKE"
            return (
              <div key={i} className="glass rounded-xl p-4 flex items-center justify-between transition-all hover:border-white/15">
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0"
                    style={{ background: fake ? "rgba(248,113,113,0.1)" : "rgba(52,211,153,0.1)" }}>
                    {fake ? "⚠️" : "✅"}
                  </div>
                  <div className="min-w-0">
                    <p className="font-inter font-semibold text-sm truncate" style={{ color: "var(--text)" }}>{r.filename || "Unknown file"}</p>
                    <p className="font-mono text-[10px] mt-0.5" style={{ color: "var(--dim)" }}>
                      {r.created_at ? new Date(r.created_at).toLocaleString() : "Unknown date"}
                      {r.timestamps?.length > 0 && (
                        <span style={{ color: "var(--fake)", marginLeft: 8 }}>
                          · {r.timestamps.length} segment{r.timestamps.length !== 1 ? "s" : ""}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 ml-4">
                  <span className="font-orbitron font-bold text-sm" style={{ color: fake ? "var(--fake)" : "var(--real)" }}>{r.confidence}%</span>
                  <span className={`pill ${fake ? "pill-red" : "pill-green"}`}>{r.verdict}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}