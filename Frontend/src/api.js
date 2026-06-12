const B = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"

// ── Token storage ─────────────────────────────────────────────────────
export const getToken  = ()    => localStorage.getItem("di_token")
export const setToken  = (t)   => localStorage.setItem("di_token", t)
export const clearToken = ()   => localStorage.removeItem("di_token")

const authHeaders = () => {
  const t = getToken()
  return t ? { Authorization: `Bearer ${t}` } : {}
}

// ── Auth ──────────────────────────────────────────────────────────────
export async function apiRegister(name, email, password) {
  const r = await fetch(`${B}/auth/register`, {
    method  : "POST",
    headers : { "Content-Type": "application/json" },
    body    : JSON.stringify({ name, email, password }),
  })
  const d = await r.json()
  if (!r.ok) throw new Error(d.detail || "Registration failed.")
  return d  // { token, user }
}

export async function apiLogin(email, password) {
  const r = await fetch(`${B}/auth/login`, {
    method  : "POST",
    headers : { "Content-Type": "application/json" },
    body    : JSON.stringify({ email, password }),
  })
  const d = await r.json()
  if (!r.ok) throw new Error(d.detail || "Sign in failed.")
  return d  // { token, user }
}

export async function apiMe() {
  const r = await fetch(`${B}/auth/me`, { headers: authHeaders() })
  const d = await r.json()
  if (!r.ok) throw new Error(d.detail || "Session expired.")
  return d
}

// ── Analysis ──────────────────────────────────────────────────────────
export async function analyzeVideo(file) {
  const fd = new FormData()
  fd.append("file", file)
  const r = await fetch(`${B}/analyze/video`, {
    method  : "POST",
    headers : authHeaders(),
    body    : fd,
  })
  const d = await r.json()
  if (!r.ok) throw new Error(d.detail || "Analysis failed.")
  return d
}

// ── Results ───────────────────────────────────────────────────────────
export async function getResults() {
  const r = await fetch(`${B}/results`, { headers: authHeaders() })
  const d = await r.json()
  if (!r.ok) throw new Error(d.detail || "Failed to fetch results.")
  return d
}

export async function clearResults() {
  const r = await fetch(`${B}/results`, {
    method  : "DELETE",
    headers : authHeaders(),
  })
  const d = await r.json()
  if (!r.ok) throw new Error(d.detail || "Failed to clear history.")
  return d
}

// ── Health ────────────────────────────────────────────────────────────
export async function checkHealth() {
  const r = await fetch(`${B}/health`)
  return r.json()
}
