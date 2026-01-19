
import React from 'react'
import { WizardProvider, useWizard } from './WizardContext'
import Stepper from '../components/Stepper'
import StepWelcome from './Steps/StepWelcome'
import StepAssessment from './Steps/StepAssessment'
import StepLearning from './Steps/StepLearning'
import StepSimulation from './Steps/StepSimulation'
import StepCertification from './Steps/StepCertification'
import StepDeploy from './Steps/StepDeploy'
import { getSplash } from '../utils/getSplash'
import SplashImage from '../components/SplashImage'

function InnerWizard() {
  const { step } = useWizard()
  const steps = [
    { comp: <StepWelcome />, title: 'Welcome', splash: getSplash('workspace,team,abstract,gradient') },
    { comp: <StepAssessment />, title: 'Day-1 Assessment', splash: getSplash('resume,developer,laptop,interview') },
    { comp: <StepLearning />, title: 'Dynamic Path', splash: getSplash('typescript,react,learning,code') },
    { comp: <StepSimulation />, title: 'Project Simulation', splash: getSplash('programming,api,frontend,testing') },
    { comp: <StepCertification />, title: 'Readiness Cert', splash: getSplash('certificate,success,award,gradient') },
    { comp: <StepDeploy />, title: 'Deployment', splash: getSplash('teamwork,project,collaboration,office') },
  ]

  const current = steps[step]

  return (
    <div className="wz-container">
      <div className="hero panel">
        <img alt="splash" src={current.splash} />
        <div className="title">
          <SplashImage keywords={current.title + ', enterprise, software, team'} />
          <h1>{current.title}</h1>
          <p>AI-driven, self-evolving learning — get deployable faster.</p>
        </div>
      </div>

      <Stepper count={steps.length} active={step} />

      <div className="panel">
        {current.comp}
      </div>
    </div>
  )
}

export default function Wizard() {
  return (
    <WizardProvider>
      <InnerWizard />
    </WizardProvider>
  )
}

