
import React from 'react'
import { useWizard } from '../WizardContext'

export default function StepWelcome() {
  const { setStep } = useWizard()
  return (
    <>
      <div className="row">
        <div>
          <h2>Welcome to the AI Learning Wizard</h2>
          <p style={{ color: 'var(--muted)' }}>
            We’ll guide you through a short, job‑ready journey:
            Assessment → Dynamic Path → Simulation → Readiness.
          </p>
        </div>
      </div>
      <div className="controls">
        <button className="btn" onClick={() => setStep(1)}>Start</button>
      </div>
    </>
  )
}
