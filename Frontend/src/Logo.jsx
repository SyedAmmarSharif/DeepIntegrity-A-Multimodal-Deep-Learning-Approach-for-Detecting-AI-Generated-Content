export function LogoIcon({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8"/>
          <stop offset="100%" stopColor="#818cf8"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="22" fill="#06061a"/>
      <path d="M50,8 L82,22 L82,52 Q82,76 50,90 Q18,76 18,52 L18,22 Z"
        fill="#06061a" stroke="url(#lg)" strokeWidth="3"/>
      <ellipse cx="50" cy="46" rx="16" ry="10" fill="none" stroke="#38bdf8" strokeWidth="2"/>
      <circle cx="50" cy="46" r="6" fill="url(#lg)"/>
      <circle cx="50" cy="46" r="2.5" fill="#06061a"/>
      <text x="50" y="74" textAnchor="middle" fontFamily="monospace" fontWeight="900" fontSize="14" fill="url(#lg)">DI</text>
    </svg>
  )
}

export function LogoFull({ size = 36 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <LogoIcon size={size}/>
      <div style={{ lineHeight: 1 }}>
        <div style={{
          fontFamily: "'Orbitron', monospace",
          fontWeight: 900,
          fontSize: "14px",
          letterSpacing: "0.05em",
        }}>
          <span style={{ color: "#f0f0ff" }}>Deep</span>
          <span style={{
            background: "linear-gradient(135deg,#38bdf8,#818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Integrity</span>
        </div>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "8px",
          letterSpacing: "0.12em",
          color: "rgba(240,240,255,0.25)",
          marginTop: "2px",
        }}>
          AI CONTENT DETECTION
        </div>
      </div>
    </div>
  )
}
