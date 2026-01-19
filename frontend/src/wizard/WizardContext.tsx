
import React, { createContext, useContext, useState } from 'react'

type AssessmentResult = {
  strengths: Record<string, number>
  gaps: Record<string, number>
} | null

type LearningItem = {
  id: string
  title: string
  type: string
  effort_hours: number
  expected_gain: Record<string, number>
}

type SimulationResult = {
  score: number
  rubric: Record<string, number>
} | null

type CertResult = {
  granted: boolean
  readiness_score: number
  pdf_path?: string | null
} | null

type State = {
  step: number
  setStep: (s: number) => void

  resumeText: string
  setResumeText: (t: string) => void

  assessment: AssessmentResult
  setAssessment: (r: AssessmentResult) => void

  projectNeed: Record<string, number>
  setProjectNeed: (p: Record<string, number>) => void

  learningItems: LearningItem[]
  setLearningItems: (arr: LearningItem[]) => void

  tasks: Record<string, any>
  setTasks: (t: Record<string, any>) => void

  selectedTaskId: string
  setSelectedTaskId: (id: string) => void

  simulation: SimulationResult
  setSimulation: (s: SimulationResult) => void

  cert: CertResult
  setCert: (c: CertResult) => void
}

const Ctx = createContext<State | null>(null)

export function WizardProvider({ children }: { children: React.ReactNode }) {
  const [step, setStep] = useState(0)
  const [resumeText, setResumeText] = useState('Built APIs with Python FastAPI; React dashboards; SQL. LLM RAG POCs.')
  const [assessment, setAssessment] = useState<AssessmentResult>(null)
  const [projectNeed, setProjectNeed] = useState<Record<string, number>>({ react: 0.8, typescript: 0.5 })
  const [learningItems, setLearningItems] = useState<LearningItem[]>([])
  const [tasks, setTasks] = useState<Record<string, any>>({})
  const [selectedTaskId, setSelectedTaskId] = useState('TASK-API-001')
  const [simulation, setSimulation] = useState<SimulationResult>(null)
  const [cert, setCert] = useState<CertResult>(null)

  const value: State = {
    step, setStep,
    resumeText, setResumeText,
    assessment, setAssessment,
    projectNeed, setProjectNeed,
    learningItems, setLearningItems,
    tasks, setTasks,
    selectedTaskId, setSelectedTaskId,
    simulation, setSimulation,
    cert, setCert
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useWizard() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useWizard must be used within WizardProvider')
  return ctx
}
