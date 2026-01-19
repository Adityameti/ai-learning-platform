
import React, { useEffect, useMemo, useState } from 'react'
import { useWizard } from '../WizardContext'

const API = 'http://localhost:8000'

export default function StepCertification() {
  const { assessment, simulation, cert, setCert, setStep } = useWizard()
  const [score, setScore] = useState(0.82)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  // A simple composite suggestion
  const suggested = useMemo(() => {
    const gapAvg = assessment ? (Object.values(assessment.gaps).reduce((a,b)=>a+b,0) / Math.max(1,Object.keys(assessment.gaps).length)) : 0.3
    const sim = simulation?.score ?? 0.7
    // invert gaps, blend with sim
    return Math.min(1, Math.max(0.5, (1 - gapAvg) * 0.5 + sim * 0.5))
  }, [assessment, simulation])

  useEffect(() => {
    // default the score to suggested if available
    setScore(prev => isFinite(suggested) ? suggested : prev)
  }, [suggested])

  async function certify() {
    setErr(null); setLoading(true)
    try {
      const r = await fetch(`${API}/cert/readiness?user_id=1&score=${score}`, { method: 'POST' })
      if (!r.ok) throw new Error(await r.text())
      const data = await r.json()
      setCert(data)
    } catch (e: any) {
      setErr(e.message || 'Failed to certify')
    } finally { setLoading(false) }
  }

  return (
    <>
      <div className="row grid-2">
        <div>
          <h3>Readiness Score</h3>
          <div className="panel">
            <p style={{ marginTop: 0, color: 'var(--muted)' }}>
              Suggested: {(suggested*100).toFixed(0)}% (based on gaps + simulation).
              You can adjust before generating the certificate.
            </p>
            <div style={{ display:'flex', gap: 12, alignItems:'center' }}>
              <input type="range" min={0.5} max={1} step={0.01} value={score} onChange={e=>setScore(parseFloat(e.target.value))} style={{ flex: 1 }} />
              <div style={{ width: 60, textAlign:'right' }}>{(score*100).toFixed(0)}%</div>
            </div>
            <div className="controls" style={{ justifyContent:'flex-start' }}>
              <button className="btn" onClick={certify} disabled={loading}>{loading ? 'Generating...' : 'Generate Certificate'}</button>
            </div>
            {err && <p style={{ color:'var(--danger)' }}>{err}</p>}
          </div>
        </div>

        <div>
          <h3>Result</h3>
          {!cert && <p style={{ color:'var(--muted)' }}>Generate to see certificate status.</p>}
          {cert && (
            <div className="success">
              <h4 style={{ marginTop: 0 }}>{cert.granted ? '✅ Readiness Granted' : '⚠️ Readiness Not Granted'}</h4>
              <p>Score: {(cert.readiness_score*100).toFixed(0)}%</p>
              {cert.pdf_path
                ? <p>Certificate PDF stored at: <code>{cert.pdf_path}</code></p>
                : <p>PDF path not available (dev mode). In production, serve a downloadable file.</p>
              }
            </div>
          )}
        </div>
      </div>

      <div className="controls">
        <button className="btn secondary" onClick={() => setStep(3)}>Back</button>
        <button className="btn" onClick={() => setStep(5)} disabled={!cert || !cert.granted}>Next</button>
      </div>
    </>
  )
}
