import React from 'react'
import { useState } from 'react'

export default function Assessment(){
  const [resume_text,setResume] = useState('Built APIs with Python FastAPI; React dashboards; SQL. LLM RAG POCs.')
  const [result, setResult] = useState<any>(null)

  async function go(){
    const res = await fetch('http://localhost:8000/assessment/day1',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ resume_text, quiz_answers:{ q1:'a', q2:'c' }})})
    setResult(await res.json())
  }

  return (
    <div style={{padding:24}}>
      <h2>Day-1 Assessment</h2>
      <textarea rows={6} style={{width:600}} value={resume_text} onChange={e=>setResume(e.target.value)} />
      <br/><button onClick={go}>Assess</button>
      {result && <pre>{JSON.stringify(result,null,2)}</pre>}
    </div>
  )
}
