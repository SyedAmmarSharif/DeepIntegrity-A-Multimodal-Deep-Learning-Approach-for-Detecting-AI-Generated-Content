import { useState, useEffect } from "react"
import { getResults, clearResults } from "../api"

function ConfidenceTooltip({ score }) {
  const n = parseFloat(score)
  let label, desc, color
  if (n >= 90)      { label="Very High"; desc="Model is almost certain about this result.";            color="var(--fake)"   }
  else if (n >= 75) { label="High";      desc="Strong indication of manipulation detected.";           color="var(--fake)"   }
  else if (n >= 60) { label="Moderate";  desc="Likely manipulated but some uncertainty remains.";      color="var(--warn)"   }
  else if (n >= 50) { label="Low";       desc="Weak signal — treat with caution.";                     color="var(--warn)"   }
  else              { label="Very Low";  desc="Model is uncertain. Result may not be reliable.";        color="var(--accent)" }
  return (
    <div className="inline-flex items-center gap-1.5 group relative">
      <span className="font-orbitron font-bold text-sm" style={{color}}>{score}</span>
      <div className="w-4 h-4 rounded-full flex items-center justify-center cursor-help text-[10px]"
        style={{background:"var(--bg4)",color:"var(--dim)",border:"1px solid var(--border)"}}>?</div>
      <div className="absolute bottom-full right-0 mb-2 w-56 p-3 rounded-xl glass2 invisible group-hover:visible z-10 transition-all"
        style={{border:"1px solid var(--border2)"}}>
        <p className="font-orbitron font-bold text-[10px] mb-1" style={{color}}>{label} Confidence</p>
        <p className="font-inter text-xs leading-relaxed" style={{color:"var(--sub)"}}>{desc}</p>
        <div className="mt-2 h-[3px] rounded-full overflow-hidden" style={{background:"var(--bg4)"}}>
          <div className="h-full rounded-full" style={{width:`${n}%`,background:`linear-gradient(90deg,var(--accent),${color})`}}/>
        </div>
      </div>
    </div>
  )
}

export default function HistoryPage({ isGuest, onSignIn, storageMode = "atlas" }) {
  const [results,  setResults]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)
  const [filter,   setFilter]   = useState("all")
  const [clearing, setClearing] = useState(false)
  const [confirm,  setConfirm]  = useState(false)

  useEffect(() => {
    if (isGuest) { setLoading(false); return }
    getResults()
      .then(d => setResults(d.results || []))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [isGuest])

  const handleClear = async () => {
    if (!confirm) { setConfirm(true); return }
    setClearing(true)
    try {
      await clearResults()
      setResults([]); setFilter("all")
    } catch { setResults([]) }
    finally { setClearing(false); setConfirm(false) }
  }

  const filtered = filter === "all" ? results : results.filter(r => r.verdict === filter.toUpperCase())
  const fakes    = results.filter(r => r.verdict === "FAKE").length
  const reals    = results.filter(r => r.verdict === "REAL").length

  /* ── GUEST LOCKED ── */
  if (isGuest) return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10 afu">
        <span className="pill pill-blue mb-3 inline-block">History</span>
        <h1 className="font-orbitron font-bold text-[1.8rem]" style={{color:"var(--text)"}}>Past Detections</h1>
      </div>
      <div className="glass2 rounded-2xl p-12 text-center space-y-6 afu d1"
        style={{border:"1px solid rgba(56,189,248,0.15)"}}>
        <div className="text-5xl float">🔒</div>
        <div className="space-y-2">
          <h2 className="font-orbitron font-bold text-xl" style={{color:"var(--text)"}}>Sign In to View History</h2>
          <p className="font-inter text-base max-w-sm mx-auto" style={{color:"var(--sub)"}}>
            History is only available for signed-in users. Create a free account to save and review all your past analyses.
          </p>
        </div>
        <div className="glass rounded-2xl p-5 max-w-sm mx-auto space-y-3 text-left">
          {["Unlimited video analyses","Full detection history","PDF report generation","Timestamp-level results"].map(f=>(
            <div key={f} className="flex items-center gap-3">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                style={{background:"rgba(56,189,248,0.15)",color:"var(--accent)"}}>✓</span>
              <span className="font-inter text-sm" style={{color:"var(--sub)"}}>{f}</span>
            </div>
          ))}
        </div>
        <button onClick={onSignIn} className="btn btn-p px-10 py-4 rounded-xl">
          Sign In to Continue →
        </button>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10 afu flex items-start justify-between">
        <div>
          <span className="pill pill-blue mb-3 inline-block">History</span>
          <h1 className="font-orbitron font-bold text-[1.8rem]" style={{color:"var(--text)"}}>Past Detections</h1>
        </div>
        {results.length > 0 && (
          <button onClick={handleClear} disabled={clearing}
            className="btn-danger px-4 py-2 rounded-xl mt-6">
            {clearing ? "Clearing..." : confirm ? "Confirm Clear?" : "Clear History"}
          </button>
        )}
      </div>

      {confirm && (
        <div className="mb-6 rounded-xl px-5 py-4 flex items-center justify-between afi"
          style={{background:"rgba(248,113,113,0.07)",border:"1px solid rgba(248,113,113,0.2)"}}>
          <p className="font-inter text-sm" style={{color:"var(--fake)"}}>
            This will permanently delete all {results.length} detection records.
          </p>
          <button onClick={()=>setConfirm(false)}
            className="font-inter text-xs ml-4 transition-colors hover:text-white"
            style={{color:"var(--sub)"}}>Cancel</button>
        </div>
      )}

      {/* Confidence guide */}
      <div className="glass rounded-2xl p-5 mb-6 afu d1">
        <p className="font-orbitron font-bold text-[10px] uppercase tracking-widest mb-3" style={{color:"var(--accent)"}}>
          Confidence Score Guide
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            {range:"90–100%", label:"Very High", color:"var(--fake)",   desc:"Near certain"},
            {range:"75–89%",  label:"High",      color:"var(--fake)",   desc:"Strong signal"},
            {range:"60–74%",  label:"Moderate",  color:"var(--warn)",   desc:"Likely but uncertain"},
            {range:"50–59%",  label:"Low",       color:"var(--warn)",   desc:"Weak signal"},
            {range:"<50%",    label:"Very Low",  color:"var(--accent)", desc:"Unreliable"},
          ].map(c=>(
            <div key={c.label} className="text-center space-y-1">
              <p className="font-orbitron font-bold text-[11px]" style={{color:c.color}}>{c.range}</p>
              <p className="font-inter text-xs" style={{color:"var(--text)"}}>{c.label}</p>
              <p className="font-mono text-[9px]" style={{color:"var(--dim)"}}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {!loading && !error && results.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-8 afu d2">
          {[
            {l:"Total Analyzed",v:results.length,c:"var(--accent)"},
            {l:"Fake Detected", v:fakes,          c:"var(--fake)"},
            {l:"Real Content",  v:reals,           c:"var(--real)"},
          ].map(s=>(
            <div key={s.l} className="glass rounded-2xl p-5 text-center">
              <p className="font-orbitron font-black text-4xl" style={{color:s.c}}>{s.v}</p>
              <p className="font-inter text-xs uppercase tracking-widest mt-1" style={{color:"var(--sub)"}}>{s.l}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="flex gap-2 mb-6 afu d3">
          {["all","fake","real"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)}
              className="px-4 py-2 rounded-xl font-inter font-semibold text-[13px] uppercase tracking-wider transition-all"
              style={{
                background:filter===f?(f==="fake"?"rgba(248,113,113,0.12)":f==="real"?"rgba(52,211,153,0.12)":"rgba(56,189,248,0.12)"):"var(--bg3)",
                color:filter===f?(f==="fake"?"var(--fake)":f==="real"?"var(--real)":"var(--accent)"):"var(--sub)",
                border:`1px solid ${filter===f?(f==="fake"?"rgba(248,113,113,0.25)":f==="real"?"rgba(52,211,153,0.25)":"rgba(56,189,248,0.25)"):"var(--border)"}`,
              }}>
              {f}{f!=="all"&&` (${f==="fake"?fakes:reals})`}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center gap-4 py-24">
          <div className="w-9 h-9 border-2 border-transparent rounded-full spin"
            style={{borderTopColor:"var(--accent)",borderRightColor:"var(--accent2)"}}/>
          <p className="font-orbitron text-[10px] uppercase tracking-widest" style={{color:"var(--sub)"}}>Loading...</p>
        </div>
      ) : error ? (
        <div className="rounded-xl px-5 py-4" style={{background:"rgba(248,113,113,0.07)",border:"1px solid rgba(248,113,113,0.18)"}}>
          <p className="font-inter text-sm" style={{color:"var(--fake)"}}>{error}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 space-y-3 afi">
          <div className="text-5xl float">📭</div>
          <p className="font-orbitron font-bold text-sm" style={{color:"var(--sub)"}}>
            {filter==="all"?"No analyses yet":`No ${filter} results`}
          </p>
          <p className="font-inter text-sm" style={{color:"var(--dim)"}}>Upload a video to get started</p>
        </div>
      ) : (
        <div className="space-y-2 afu d3">
          {filtered.map((r,i)=>{
            const fake = r.verdict==="FAKE"
            return(
              <div key={i} className="glass rounded-xl p-4 flex items-center justify-between transition-all hover:border-white/15">
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0"
                    style={{background:fake?"rgba(248,113,113,0.1)":"rgba(52,211,153,0.1)"}}>
                    {fake?"⚠️":"✅"}
                  </div>
                  <div className="min-w-0">
                    <p className="font-inter font-semibold text-sm truncate" style={{color:"var(--text)"}}>{r.filename||"Unknown file"}</p>
                    <p className="font-mono text-[10px] mt-0.5" style={{color:"var(--dim)"}}>
                      {r.created_at?new Date(r.created_at).toLocaleString():"Unknown date"}
                      {r.timestamps?.length>0&&(
                        <span style={{color:"var(--fake)",marginLeft:8}}>
                          · {r.timestamps.length} segment{r.timestamps.length!==1?"s":""}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 ml-4">
                  <ConfidenceTooltip score={r.confidence+"%"}/>
                  <span className={`pill ${fake?"pill-red":"pill-green"}`}>{r.verdict}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
