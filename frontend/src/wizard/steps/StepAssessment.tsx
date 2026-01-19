
import React, { useState } from 'react'
import { useWizard } from '../WizardContext'

const API = 'http://localhost:8000'

export default function StepAssessment() {
  const { resumeText, setResumeText, assessment, setAssessment, setStep } = useWizard()
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function assess() {
    setErr(null); setLoading(true)
    try {
      const res = await fetch(`${API}/assessment/day1`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume_text: resumeText, quiz_answers: { q1: 'a', q2: 'c' } })
      })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setAssessment(data)
    } catch (e: any) {
      setErr(e.message || 'Failed to assess')
    } finally {
      setLoading(false)
    }
  }

  const strengths = assessment?.strengths || {}
  const gaps = assessment?.gaps || {}

  return (
    <>
      <div className="row grid-2">
        <div>
          <h3>Paste your resume summary</h3>
          <textarea
            rows={10}
            style={{ width: '100%', background:'#0f1930', color:'white', border:'1px solid #22304f', borderRadius: 10, padding: 10 }}
            value={resumeText}
            onChange={e=>setResumeText(e.target.value)}
          />
          <div className="controls" style={{ justifyContent: 'flex-start' }}>
            <button className="btn" onClick={assess} disabled={loading}>{loading ? 'Assessing...' : 'Run Day‑1 Assessment'}</button>
          </div>
          {err && <p style={{ color: 'var(--danger)' }}>{err}</p>}
        </div>

        <div>
          <h3>Snapshot</h3>
          <div className="panel">
            <p style={{ marginTop: 0, color: 'var(--muted)' }}>Strengths (estimated proficiency)</p>
            {Object.keys(strengths).length === 0 && <p style={{ color: 'var(--muted)' }}>Run assessment to view strengths.</p>}
            {Object.entries(strengths).map(([k, v]) => (
              <div className="kpi" key={'s-'+k}>
                <div style={{ width: 120 }}>{k}</div>
                <div className="bar">
                  <span style={{ width: `${Math.round(v*100)}%`}} />
                </div>
                <div style={{ width: 40, textAlign: 'right' }}>{(v*100).toFixed(0)}%</div>
              </div>
            ))}
          </div>

          <div className="panel" style={{ marginTop: 12 }}>
            <p style={{ marginTop: 0, color: 'var(--muted)' }}>Gaps (to reach org baseline)</p>
            {Object.keys(gaps).length === 0 && <p style={{ color: 'var(--muted)' }}>Run assessment to view gaps.</p>}
            {Object.entries(gaps).map(([k, v]) => (
              <div className="kpi" key={'g-'+k}>
                <div style={{ width: 120 }}>{k}</div>
                <div className="bar">
                  <span style={{ width: `${Math.round(v*100)}%`, background: 'linear-gradient(90deg, var(--warning), var(--accent))' }} />
                </div>
                <div style={{ width: 40, textAlign: 'right' }}>{(v*100).toFixed(0)}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="controls">
        <button className="btn secondary" onClick={() => setStep(0)}>Back</button>
        <button className="btn" onClick={() => setStep(2)} disabled={!assessment}>Next</button>
      </div>
    </>
  )
}
