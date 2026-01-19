
import React, { useState } from 'react'
import { useWizard } from '../WizardContext'
import Card from '../../components/Card'
import { getSplash } from '../../utils/getSplash'

const API = 'http://localhost:8000'

export default function StepLearning() {
  const { assessment, projectNeed, setProjectNeed, learningItems, setLearningItems, setStep } = useWizard()
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function generatePath() {
    if (!assessment) return
    setErr(null); setLoading(true)
    try {
      const res = await fetch(`${API}/learning/path`, {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ assessment, project_need: projectNeed })
      })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json()
      const items = (data.items || []).map((it: any) => ({
        id: it.id, title: it.title, type: it.type,
        effort_hours: it.effort_hours,
        expected_gain: it.expected_gain
      }))
      setLearningItems(items)
    } catch (e: any) {
      setErr(e.message || 'Failed to generate path')
    } finally { setLoading(false) }
  }

  function slider(label: string, val: number, onChange: (n:number)=>void) {
    return (
      <div className="panel" style={{ padding: 14 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom: 8 }}>
          <div style={{ fontWeight: 600 }}>{label}</div>
          <div style={{ color: 'var(--muted)' }}>{val.toFixed(2)}</div>
        </div>
        <input type="range" min={0} max={1} step={0.05} value={val} onChange={e=>onChange(parseFloat(e.target.value))} style={{ width: '100%' }} />
      </div>
    )
  }

  return (
    <>
      <div className="row grid-2">
        <div>
          <h3>Set immediate project needs</h3>
          <p style={{ color:'var(--muted)' }}>Tune the relative skill need for this project.</p>

          {slider('React', projectNeed.react ?? 0.8, (n)=>setProjectNeed({ ...projectNeed, react: n }))}
          {slider('TypeScript', projectNeed.typescript ?? 0.5, (n)=>setProjectNeed({ ...projectNeed, typescript: n }))}
          {slider('Python', projectNeed.python ?? 0, (n)=>setProjectNeed({ ...projectNeed, python: n }))}

          <div className="controls" style={{ justifyContent:'flex-start' }}>
            <button className="btn" onClick={generatePath} disabled={!assessment || loading}>
              {loading ? 'Generating...' : 'Generate Dynamic Path'}
            </button>
          </div>
          {err && <p style={{ color:'var(--danger)' }}>{err}</p>}
        </div>

        <div>
          <h3>Your Micro‑projects</h3>
          {learningItems.length === 0 && <p style={{ color:'var(--muted)' }}>Generate the path to view micro‑projects.</p>}

          <div className="row grid-3">
            {learningItems.map((it) => {
              const skill = Object.keys(it.expected_gain || {})[0] || 'learning'
              const gain = it.expected_gain[skill] ?? 0
              return (
                <Card key={it.id}
                  // img={getSplash(`${skill}, developer, code`)}
                  title={it.title}
                  footer={<span className="tag">~{it.effort_hours} hrs</span>}
                >
                  <div className="meta">Type: {it.type}</div>
                  <div className="kpi" style={{ marginTop: 10 }}>
                    <div style={{ width: 140 }}>Expected gain in {skill}</div>
                    <div className="bar"><span style={{ width: `${Math.round(gain*100)}%` }} /></div>
                    <div style={{ width: 40, textAlign:'right' }}>{Math.round(gain*100)}%</div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>

      <div className="controls">
        <button className="btn secondary" onClick={() => setStep(1)}>Back</button>
        <button className="btn" onClick={() => setStep(3)} disabled={learningItems.length === 0}>Next</button>
      </div>
    </>
  )
}
