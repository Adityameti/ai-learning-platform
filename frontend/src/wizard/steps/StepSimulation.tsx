
import React, { useEffect, useState } from 'react'
import { useWizard } from '../WizardContext'
import Card from '../../components/Card'
import { getSplash } from '../../utils/getSplash'

const API = 'http://localhost:8000'

export default function StepSimulation() {
  const { tasks, setTasks, selectedTaskId, setSelectedTaskId, simulation, setSimulation, setStep } = useWizard()
  const [submission, setSubmission] = useState('Design: clean modular; API endpoint; tests included')
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch(`${API}/simulation/tasks`)
        const data = await r.json()
        setTasks(data)
        if (!selectedTaskId) setSelectedTaskId(Object.keys(data)[0])
      } catch (e) {
        // ignore
      }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function submit() {
    setErr(null); setLoading(true)
    try {
      const r = await fetch(`${API}/simulation/submit`, {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ task_id: selectedTaskId, submission_text: submission })
      })
      if (!r.ok) throw new Error(await r.text())
      const data = await r.json()
      setSimulation(data)
    } catch (e: any) {
      setErr(e.message || 'Failed to score')
    } finally { setLoading(false) }
  }

  const items = Object.entries(tasks || {})

  return (
    <>
      <div className="row grid-2">
        <div>
          <h3>Pick a real project task</h3>
          <div className="row grid-3">
            {items.map(([id, t]) => (
              <div key={id} onClick={()=>setSelectedTaskId(id)} style={{ cursor: 'pointer' }}>
                <Card title={t.title} img={getSplash(`${id}, code, developer`)}>
                  <div className="meta">ID: {id}</div>
                  <div style={{ marginTop: 8 }}>
                    {Object.keys(t.skills).map((s:string)=> <span key={s} className="tag">{s}</span>)}
                  </div>
                  {selectedTaskId === id && <div className="tag" style={{ background: 'var(--accent)' }}>Selected</div>}
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3>Submit your solution</h3>
          <textarea
            rows={10}
            style={{ width: '100%', background:'#0f1930', color:'white', border:'1px solid #22304f', borderRadius: 10, padding: 10 }}
            value={submission}
            onChange={e=>setSubmission(e.target.value)}
          />
          <div className="controls" style={{ justifyContent:'flex-start' }}>
            <button className="btn" onClick={submit} disabled={!selectedTaskId || loading}>
              {loading ? 'Scoring...' : 'Submit for Auto‑Scoring'}
            </button>
          </div>
          {err && <p style={{ color:'var(--danger)' }}>{err}</p>}

          {simulation && (
            <div className="panel" style={{ marginTop: 14 }}>
              <h4 style={{ marginTop: 0 }}>Score: {(simulation.score*100).toFixed(0)}%</h4>
              <div className="score">
                {Object.entries(simulation.rubric || {}).map(([k, v]) => (
                  <div className="line" key={k}>
                    <div className="label">{k}</div>
                    <div className="meter">
                      <span style={{ width: `${Math.round((v as number)*100)}%` }} />
                    </div>
                    <div style={{ width: 40, textAlign: 'right' }}>{Math.round((v as number)*100)}%</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="controls">
        <button className="btn secondary" onClick={() => setStep(2)}>Back</button>
        <button className="btn" onClick={() => setStep(4)} disabled={!simulation}>Next</button>
      </div>
    </>
  )
}
