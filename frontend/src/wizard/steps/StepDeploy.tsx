
import React from 'react'
import { Link } from 'react-router-dom'
import { useWizard } from '../WizardContext'
import Card from '../../components/Card'
import { getSplash } from '../../utils/getSplash'

export default function StepDeploy() {
  const { learningItems, simulation } = useWizard()

  return (
    <>
      <div className="row grid-2">
        <div>
          <h3>Ready to Deploy 🚀</h3>
          <div className="panel">
            <p style={{ color:'var(--muted)' }}>
              You’re now marked as deployable. Managers can view best bench‑to‑project matches and assign you.
            </p>
            <ul>
              <li>Dynamic learning items planned: <b>{learningItems.length}</b></li>
              <li>Latest simulation score: <b>{simulation ? `${Math.round((simulation.score ?? 0)*100)}%` : '—'}</b></li>
            </ul>
          </div>

          <div className="controls" style={{ justifyContent:'flex-start' }}>
            <Link className="btn" to="/manager">Open Manager Dashboard</Link>
            <Link className="btn secondary" to="/hr">Open HR Dashboard</Link>
          </div>
        </div>

        <div>
          <h3>Suggested Next Projects</h3>
          <div className="row grid-3">
            {['React Feature Squad','API Integration Team','GenAI/RAG POC'].map((p, idx)=>(
              <Card key={p} title={p} img={getSplash(`${p}, software, team`)}>
                <div className="meta">Priority: {idx===0 ? 'High' : 'Medium'}</div>
                <div style={{ marginTop: 8 }}>
                  {idx===0 && <span className="tag">React</span>}
                  {idx!==2 && <span className="tag">TypeScript</span>}
                  {idx!==1 && <span className="tag">Python</span>}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="controls">
        <Link className="btn secondary" to="/wizard">Restart Wizard</Link>
      </div>
    </>
  )
}
